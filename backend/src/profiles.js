// Universal Profiles by name (LSP3), for the Verify page. The chain cannot be searched by name, so the question goes
// to LUKSO's public profile index (Envio, search_profiles), the one Cross_Chain's UP Wallet page uses. It is asked by
// the backend, never by the browser: the index sees the name and this server's IP, not the visitor's.
// Names are chosen freely and are not unique: the answer is only a list of addresses to choose from, and the badge is
// always read on-chain for the chosen address. The index is never trusted for anything about the badge.
import { getAddress, isAddress } from "ethers";

export const PROFILE_INDEXES = {
  luksoMainnet: "https://envio.lukso-mainnet.universal.tech/v1/graphql",
  luksoTestnet: "https://envio.lukso-testnet.universal.tech/v1/graphql",
};
export const MAX_RESULTS = 10;
const QUERY = "query($search: String!) { search_profiles(args: { search: $search }, limit: 50) { id name } }";
const MAX_ANSWER_BYTES = 256 * 1024;

// control characters, zero-width and direction marks: they could make a name look like another one
const clean = (s) => String(s ?? "").replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e\u2060-\u206f\ufeff]/g, "").trim();

/** "name", "@name" or "name#abcd" (abcd: the address's first four hex digits), or null when it is not a name. */
export function parseName(text) {
  if (typeof text !== "string" || text.length > 80) return null;
  const [name, suffix = "", ...rest] = clean(text).replace(/^@/, "").split("#").map((s) => s.trim());
  if (rest.length || [...name].length < 2 || !/^[0-9a-f]{0,4}$/i.test(suffix)) return null;
  return { name, suffix: suffix.toLowerCase() };
}

/** @returns {{search: (q: {name: string, suffix: string}) => Promise<{up: string, name: string}[]>}} */
export function createProfileSearch(url, { fetchImpl = fetch, timeoutMs = 6_000 } = {}) {
  return {
    async search({ name, suffix }) {
      const res = await fetchImpl(url, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ query: QUERY, variables: { search: name } }),
        signal: AbortSignal.timeout(timeoutMs),
        redirect: "error",
      });
      if (!res.ok) throw new Error("profile index");
      const text = await res.text();
      if (text.length > MAX_ANSWER_BYTES) throw new Error("profile index");
      const rows = JSON.parse(text)?.data?.search_profiles;
      if (!Array.isArray(rows)) throw new Error("profile index");
      const found = new Map();
      for (const r of rows) {
        const shown = clean(r?.name).slice(0, 60);
        if (!shown || typeof r.id !== "string" || !isAddress(r.id)) continue;
        const up = getAddress(r.id);
        if (up.slice(2, 2 + suffix.length).toLowerCase() === suffix) found.set(up, { up, name: shown });
      }
      const same = (p) => (p.name.toLowerCase() === name.toLowerCase() ? 0 : 1); // the exact name first
      return [...found.values()].sort((a, b) => same(a) - same(b)).slice(0, MAX_RESULTS);
    },
  };
}
