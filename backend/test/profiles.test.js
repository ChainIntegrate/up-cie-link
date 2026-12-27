import assert from "node:assert/strict";
import { afterEach, describe, it } from "node:test";
import { createApp } from "../src/app.js";
import { openDb } from "../src/db.js";
import { createProfileSearch, parseName } from "../src/profiles.js";

const A = "0x83cbe526d949a3aaab4ef9a03e48dd862e81472c";
const B = "0x4a2605796e0d91a9667d6e30365aeec384c48c27";
const answer = (rows) => async () => new Response(JSON.stringify({ data: { search_profiles: rows } }));

describe("profiles by name", () => {
  it("reads name, @name and name#abcd; refuses the rest", () => {
    assert.deepEqual(parseName(" @Alice "), { name: "Alice", suffix: "" });
    assert.deepEqual(parseName("Alice#83CB"), { name: "Alice", suffix: "83cb" });
    for (const bad of ["a", "", "#83cb", "Alice#zz", "a#b#c", "x".repeat(81), 5, null, "\u200b\u200bA"]) assert.equal(parseName(bad), null);
  });

  it("sends the name as a variable, keeps valid addresses, puts the exact name first, filters by #abcd", async () => {
    let sent;
    const rows = [{ id: A, name: "alice2" }, { id: B, name: "Al\u202eice" }, { id: "0x12", name: "Alice" }, { id: A, name: null }, null];
    const s = createProfileSearch("http://index", { fetchImpl: async (_u, o) => ((sent = JSON.parse(o.body)), answer(rows)()) });
    const all = await s.search({ name: 'alice"', suffix: "" });
    assert.equal(sent.variables.search, 'alice"');
    assert.ok(!sent.query.includes("alice"));
    assert.equal(all.length, 2);
    assert.deepEqual((await s.search({ name: "alice", suffix: "" })).map((p) => p.name), ["Alice", "alice2"]);
    assert.deepEqual((await s.search({ name: "alice", suffix: "83" })).map((p) => p.up.toLowerCase()), [A]);
  });

  it("an error or an unexpected answer of the index is an error", async () => {
    for (const f of [async () => new Response("no", { status: 500 }), async () => new Response('{"errors":[]}'), async () => new Response("<html>")]) {
      await assert.rejects(createProfileSearch("http://index", { fetchImpl: f }).search({ name: "alice", suffix: "" }));
    }
  });
});

describe("API: /api/profiles/search", () => {
  let server;
  afterEach(() => server?.close());
  const start = async (profiles) => {
    const cfg = { network: "luksoTestnet", deployment: { address: A, chainId: 4201 }, publicOrigin: "https://x.example" };
    server = createApp({ db: openDb(":memory:"), cfg, upChecker: {}, profiles }).listen(0, "127.0.0.1");
    await new Promise((r) => server.once("listening", r));
    const { port } = server.address();
    return async (name) => {
      const r = await fetch(`http://127.0.0.1:${port}/api/profiles/search`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name }) });
      return [r.status, await r.json()];
    };
  };

  it("answers the list, once per name for a minute; errors by code; limited per client", async () => {
    let calls = 0;
    const ask = await start({ search: async ({ name }) => { calls++; if (name === "down") throw new Error("x"); return [{ up: A, name }]; } });
    assert.deepEqual(await ask("Alice"), [200, { profiles: [{ up: A, name: "Alice" }] }]);
    await ask("alice");
    assert.equal(calls, 1);
    assert.deepEqual(await ask("a"), [400, { error: "INVALID_NAME" }]);
    assert.deepEqual(await ask("down"), [502, { error: "NAME_SEARCH_FAILED" }]);
    let last;
    for (let i = 0; i < 20; i++) last = await ask("Alice");
    assert.deepEqual(last, [429, { error: "RATE_LIMITED" }]);
  });

  it("is off without an index", async () => {
    assert.deepEqual(await (await start(undefined))("Alice"), [503, { error: "NAME_SEARCH_FAILED" }]);
  });
});
