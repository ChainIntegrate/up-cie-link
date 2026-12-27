// Is the Ministero dell'Interno OCSP service working? Asked by the monitor every hour, with a RANDOM serial number:
// no holder's certificate is involved. Unlike the daily revocation recheck, it does not need any active badge.
import { randomBytes } from "node:crypto";
import { readFileSync, readdirSync } from "node:fs";
import https from "node:https";
import path from "node:path";
import { httpOcsp, ocspStatus } from "./cie/ocsp.js";
import { CieError, parseAsn1, parseCertificate, pkijs } from "./cie/pki.js";
import { trustStoreFromCerts } from "./cie/trust.js";

export const OCSP_URL = "https://ocsp.cie.interno.gov.it/";
const UNAUTHORIZED = 6; // RFC 6960: the responder works, but has no record of the certificate asked for

const REASONS = {
  CERT_HAS_EXPIRED: "the HTTPS certificate of the site has expired",
  CERT_NOT_YET_VALID: "the HTTPS certificate of the site is not valid yet",
  UNABLE_TO_VERIFY_LEAF_SIGNATURE: "the HTTPS certificate cannot be verified (incomplete chain or unknown authority)",
  UNABLE_TO_GET_ISSUER_CERT_LOCALLY: "the HTTPS certificate cannot be verified (incomplete chain or unknown authority)",
  SELF_SIGNED_CERT_IN_CHAIN: "the HTTPS certificate cannot be verified (unknown authority)",
  DEPTH_ZERO_SELF_SIGNED_CERT: "the HTTPS certificate is self-signed",
  ERR_TLS_CERT_ALTNAME_INVALID: "the HTTPS certificate belongs to another site",
  ENOTFOUND: "the site name does not resolve (DNS)",
  EAI_AGAIN: "the site name does not resolve (DNS)",
  ECONNREFUSED: "connection refused",
  ECONNRESET: "connection closed by the site",
};
const TLS_CODES = new Set(Object.keys(REASONS).filter((c) => REASONS[c].includes("HTTPS certificate")));

function describeError(e) {
  if (e?.name === "TimeoutError") return { code: "TIMEOUT", reason: "no answer in time" };
  const code = e?.cause?.code ?? e?.code;
  if (code) return { code, reason: REASONS[code] ?? `network error ${code}` };
  if (/^HTTP \d+$/.test(e?.message ?? "")) return { code: "HTTP", reason: `the site answers ${e.message}` };
  return { code: "NETWORK", reason: "network error" };
}

/** The CIE sub CAs in the trust store folder (public certificates). */
export function loadIssuers(dir) {
  const certs = [];
  for (const f of readdirSync(dir).filter((n) => /\.(pem|cer|crt|der)$/i.test(n))) {
    try {
      certs.push(parseCertificate(readFileSync(path.join(dir, f))));
    } catch {
      /* reported by the monitor as ca_unreadable */
    }
  }
  return trustStoreFromCerts(certs, []).intermediates;
}

/**
 * @returns {Promise<{ok: boolean, code: string, reason: string}>} ok = the responder gave a usable answer for every
 *   issuer: signed by the CIE authority and fresh, or "no record of this certificate"
 */
export async function probeOcsp({ issuers, url = OCSP_URL, transport = httpOcsp, now = new Date() }) {
  if (issuers.length === 0) return { ok: false, code: "NO_ISSUER", reason: "no CIE sub CA in the trust store: nothing to ask" };
  for (const issuer of issuers) {
    let failure = null;
    let responderStatus = null;
    const spy = async (u, request) => {
      try {
        const der = await transport(u, request);
        try {
          responderStatus = new pkijs.OCSPResponse({ schema: parseAsn1(der) }).responseStatus.valueBlock.valueDec;
        } catch {
          /* not an OCSP response: ocspStatus reports it */
        }
        return der;
      } catch (e) {
        failure = describeError(e);
        throw e;
      }
    };
    const serialHex = Buffer.concat([Buffer.from([0x01]), randomBytes(15)]).toString("hex");
    try {
      await ocspStatus({ issuer, serialHex, url, transport: spy, now });
    } catch (e) {
      if (failure) return { ok: false, ...failure };
      if (responderStatus === UNAUTHORIZED) continue;
      if (responderStatus) return { ok: false, code: "RESPONDER_ERROR", reason: `the service answers with OCSP error ${responderStatus}` };
      return { ok: false, code: "INVALID", reason: `the service answers, but the answer is not usable (${e instanceof CieError ? e.message : "error"})` };
    }
  }
  return { ok: true, code: "OK", reason: "the service answers correctly" };
}

/**
 * Diagnosis only (monitor --ocsp): the same question without checking the HTTPS certificate. It tells whether the
 * certificate is the only fault. Never used to verify a CIE; the OCSP answer's own signature is checked as always.
 */
function insecureTransport(url, body, timeoutMs = 10_000) {
  return new Promise((resolve, reject) => {
    const headers = { "Content-Type": "application/ocsp-request", Accept: "application/ocsp-response", "Content-Length": body.length };
    const req = https.request(url, { method: "POST", headers, rejectUnauthorized: false, signal: AbortSignal.timeout(timeoutMs) }, (res) => {
      const chunks = [];
      res.on("data", (c) => chunks.push(c));
      res.on("error", reject);
      res.on("end", () => (res.statusCode === 200 ? resolve(Buffer.concat(chunks)) : reject(new Error(`HTTP ${res.statusCode}`))));
    });
    req.on("error", (e) => reject(e.name === "AbortError" && e.cause ? e.cause : e));
    req.end(body);
  });
}

/** @returns {Promise<string[]>} lines for the terminal */
export async function diagnoseOcsp({ issuers, url = OCSP_URL, transport, insecure = insecureTransport }) {
  const normal = await probeOcsp({ issuers, url, transport });
  const lines = [`OCSP service ${url}`, `  normal check:              ${normal.ok ? "OK" : "FAILED"}, ${normal.reason}`];
  if (normal.ok || !TLS_CODES.has(normal.code)) return lines;
  const behind = await probeOcsp({ issuers, url, transport: insecure });
  lines.push(`  ignoring the certificate:  ${behind.ok ? "OK" : "FAILED"}, ${behind.reason}`);
  lines.push(behind.ok ? "  => the HTTPS certificate is the only fault found" : "  => there is another fault besides the HTTPS certificate");
  return lines;
}
