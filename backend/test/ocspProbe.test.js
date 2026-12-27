// The monitor asks the Ministry's OCSP service every hour: e-mail when it stops, e-mail when it works again.
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import https from "node:https";
import { tmpdir } from "node:os";
import path from "node:path";
import { after, before, describe, it } from "node:test";
import { openDb, kvSet } from "../src/db.js";
import { runMonitor } from "../src/monitor.js";
import { diagnoseOcsp, loadIssuers, probeOcsp } from "../src/ocspProbe.js";
import { createFakePki } from "./helpers/fake-pki.js";

const HOUR = 3_600_000;
const expired = async () => { throw Object.assign(new TypeError("fetch failed"), { cause: { code: "CERT_HAS_EXPIRED" } }); };

describe("OCSP probe", () => {
  let pki, issuers, dir;
  before(() => {
    pki = createFakePki();
    dir = mkdtempSync(path.join(tmpdir(), "ocsp-probe-"));
    writeFileSync(path.join(dir, "root.pem"), pki.rootPem);
    writeFileSync(path.join(dir, "sub.pem"), pki.subPem);
    writeFileSync(path.join(dir, "broken.pem"), "x");
    issuers = loadIssuers(dir);
  });
  after(() => {
    pki.cleanup();
    rmSync(dir, { recursive: true, force: true });
  });

  it("asks about a random serial number, for the sub CAs only, and accepts a signed answer", async () => {
    assert.equal(issuers.length, 1);
    const seen = [];
    const transport = async (u, req) => { seen.push(req.toString("hex")); return pki.ocspTransport(u, req); };
    assert.equal((await probeOcsp({ issuers, transport })).ok, true);
    assert.equal((await probeOcsp({ issuers, transport })).ok, true);
    assert.notEqual(seen[0], seen[1]);
  });

  it("names the fault", async () => {
    const probe = (transport) => probeOcsp({ issuers, transport });
    assert.match((await probe(expired)).reason, /certificate of the site has expired/);
    assert.equal((await probe(async () => { throw new Error("HTTP 503"); })).reason, "the site answers HTTP 503");
    assert.equal((await probe(async () => { throw new DOMException("t", "TimeoutError"); })).code, "TIMEOUT");
    assert.equal((await probe(async () => Buffer.from("<html>"))).code, "INVALID");
    // OCSPResponse ::= { responseStatus } only: 2 internal error, 6 unauthorized (no record: the service works)
    const status = (n) => async () => Buffer.from([0x30, 0x03, 0x0a, 0x01, n]);
    assert.equal((await probe(status(2))).code, "RESPONDER_ERROR");
    assert.equal((await probe(status(6))).ok, true);
    const other = createFakePki();
    try {
      assert.equal((await probe(other.ocspTransport)).code, "INVALID"); // signed by somebody else
    } finally {
      other.cleanup();
    }
    assert.equal((await probeOcsp({ issuers: [], transport: pki.ocspTransport })).ok, false);
  });

  it("diagnosis: tells whether the HTTPS certificate is the only fault (real TLS server)", async () => {
    execFileSync("openssl", ["req", "-x509", "-newkey", "rsa:2048", "-nodes", "-keyout", "tls.key", "-out", "tls.crt", "-subj", "/CN=localhost", "-days", "1"], { cwd: dir, stdio: "ignore" });
    let answer = (body) => pki.ocspTransport("", body);
    const server = https.createServer({ key: readFileSync(path.join(dir, "tls.key")), cert: readFileSync(path.join(dir, "tls.crt")) }, (req, res) => {
      const chunks = [];
      req.on("data", (c) => chunks.push(c));
      req.on("end", async () => res.end(await answer(Buffer.concat(chunks))));
    });
    await new Promise((r) => server.listen(0, "127.0.0.1", r));
    try {
      const url = `https://127.0.0.1:${server.address().port}/`;
      const ok = (await diagnoseOcsp({ issuers, url })).join("\n");
      assert.match(ok, /normal check: +FAILED, the HTTPS certificate is self-signed/);
      assert.match(ok, /certificate is the only fault found/);
      answer = () => Buffer.from("no");
      assert.match((await diagnoseOcsp({ issuers, url })).join("\n"), /there is another fault/);
    } finally {
      server.close();
      server.closeAllConnections();
    }
  });
});

describe("monitor: OCSP service stopped and back", () => {
  const cfg = { network: "luksoTestnet", port: 1, deployment: { chainId: 4201, address: "0x83cBE526D949A3AaaB4EF9a03E48dd862e81472C" }, attesterAddress: "0x8F42E3A2a23DE54a8DFa94502f344Cb81062723a", minAttesterBalance: 0n, backupDir: null, trustDir: null, retryDelayMs: 1, healthRetryDelayMs: 1, digestHourUtc: 24 };
  const provider = { send: async () => { throw new Error("down"); } }; // rpc_down and backup_missing stay open
  const good = { ok: true, code: "OK", reason: "" };
  const bad = { ok: false, code: "CERT_HAS_EXPIRED", reason: "the HTTPS certificate of the site has expired" };

  function setup(db = null) {
    const dir = mkdtempSync(path.join(tmpdir(), "ocsp-mon-"));
    const s = { t: Date.parse("2026-12-20T00:00:00Z"), sent: [], failMail: false };
    const mailer = { send: async (subject, text) => { if (s.failMail) throw new Error("smtp"); s.sent.push({ subject, text }); } };
    s.stateFile = path.join(dir, "state.json");
    s.run = async (probe, extra = {}) => {
      s.t += HOUR;
      s.sent.length = 0;
      const now = s.t;
      const r = await runMonitor({ cfg, provider, db, fetchHealth: async () => ({ ok: true, indexer: { at: now } }), probe: async () => probe, mailer, stateFile: s.stateFile, now, ...extra });
      return { ids: r.findings.map((f) => f.id), subjects: s.sent.map((m) => m.subject), text: s.sent.map((m) => m.text).join("\n") };
    };
    s.done = () => rmSync(dir, { recursive: true, force: true });
    return s;
  }

  it("problem after two failures in a row, then one e-mail when it works again", async () => {
    const s = setup();
    try {
      await s.run(good); // the unrelated findings are reported here
      assert.deepEqual((await s.run(bad)).subjects, []); // a single failure is not reported
      assert.deepEqual((await s.run(good)).subjects, []);
      await s.run(bad);
      const down = await s.run(bad);
      assert.match(down.subjects.join(), /^\[PROBLEM\]/);
      assert.match(down.text, /OCSP service does not work.*has expired/);
      assert.deepEqual((await s.run(bad)).subjects, []);

      s.failMail = true;
      await s.run(good); // e-mail not delivered: tried again
      s.failMail = false;
      const back = await s.run(good);
      assert.deepEqual(back.subjects, ["[OK] up-cie-link luksoTestnet: the Ministry's OCSP service works again"]);
      assert.match(back.text, /Still open:[^]*RPC not reachable/);
      assert.deepEqual((await s.run(good)).subjects, []);
    } finally {
      s.done();
    }
  });

  it("an outage already reported by the daily recheck is closed by the probe, and not reopened by old data", async () => {
    const db = openDb(":memory:");
    kvSet(db, "ocsp_unavailable", { days: 11, lastDay: "2026-12-19" });
    kvSet(db, "revocation", { at: Date.parse("2026-12-19T12:00:00Z"), checked: 1, good: 0, revoked: 0, unavailable: 1, errors: 0 });
    const s = setup(db);
    try {
      assert.ok((await s.run(undefined, { probe: undefined })).ids.includes("ocsp_unavailable"));
      assert.ok(existsSync(s.stateFile));
      const back = await s.run(good);
      assert.ok(!back.ids.includes("ocsp_unavailable"));
      assert.match(back.subjects.join(), /works again$/);
      assert.deepEqual((await s.run(bad)).subjects, []);
      assert.deepEqual((await s.run(good)).subjects, []);
      // a recheck AFTER the return that still fails is reported
      kvSet(db, "revocation", { at: s.t, checked: 1, good: 0, revoked: 0, unavailable: 1, errors: 0 });
      assert.ok((await s.run(good)).ids.includes("ocsp_unavailable"));
    } finally {
      s.done();
    }
  });
});
