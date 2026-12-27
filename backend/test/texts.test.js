// The pages use everyday words. The technical ones are allowed on the "technical details" page, on the
// owner-only admin page, and in the few places listed here.
import assert from "node:assert/strict";
import { test } from "node:test";

globalThis.location ??= { search: "" };
const { allKeys } = await import("../../frontend/js/i18n.js");

const FORBIDDEN =
  /\b(universal profiles?|universal everything|lukso|lyx|lsp\d*|blockchain|on-chain|off-chain|cross-chain|chain|token|nft|wallets?|crypto|cripto|metamask|ipfs|ledger|gas|smart contracts?|controllers?|sign permission|transazion[ei]|transactions?|coni[oa]?|mint(s|ed|ing)?|enunciat[oi])\b/gi;
const UP = /\bUPs?\b/g; // capitals only: "up" is an English word

// names of programs and services, which have to be written as they are
const NAMES = /UP CIE Link|UP Wallet|UP Browser|Universal Profiles/g;

// key -> [reason, the exact phrases allowed]
const NETWORK = ["the user looks for this name in the app", [/"LUKSO"/g]];
const ALLOWED = {
  wcIntro: NETWORK,
  wcIntroPhone: NETWORK,
  guide: NETWORK,
  "errors.WC_WRONG_CHAIN": NETWORK,
  "errors.WRONG_CHAIN": NETWORK,
  upSignText: ["the words found in the text to sign", [/"Universal Profile"/g]],
  privacy: [
    "informed consent on a permanent public record, and who receives the data",
    [/blockchain/, /LUKSO/g],
  ],
  legal: ["who makes the programs", [/LUKSO/g]],
};
const ADMIN_ERRORS = new Set(["NOT_OWNER", "ALREADY_SET", "ADMIN_LOGIN_REQUIRED", "METADATA_FILE_MISSING"]);
const isTechnical = (key) => /^(admin|tech[A-Z]|tech$)/.test(key);

/** What a reader sees: no tags or attributes. */
const visible = (html) => html.replace(/<[^>]*>/g, " ");

function* clientTexts(texts) {
  for (const [key, value] of Object.entries(texts)) {
    if (key === "errors") for (const [code, text] of Object.entries(value)) !ADMIN_ERRORS.has(code) && (yield [`errors.${code}`, text]);
    else if (!isTechnical(key)) yield [key, value];
  }
}

const offending = (key, text) => {
  let s = visible(text).replace(NAMES, " ");
  for (const re of ALLOWED[key]?.[1] ?? []) s = s.replace(re, " ");
  return [...(s.match(FORBIDDEN) ?? []), ...(s.match(UP) ?? [])];
};

for (const lang of ["it", "en"]) {
  test(`${lang}: no technical words in the texts for the public`, () => {
    const found = [];
    for (const [key, text] of clientTexts(allKeys()[lang])) for (const word of offending(key, text)) found.push(`${key}: ${word}`);
    assert.deepEqual(found, []);
  });
}

test("the check does find technical words", () => {
  assert.deepEqual(offending("x", 'Collega la <a href="/x">UP</a> con UP Wallet: la transazione va sulla blockchain'), ["transazione", "blockchain", "UP"]);
});

test("both languages have the same keys", () => {
  const { it, en } = allKeys();
  assert.deepEqual(Object.keys(it).sort(), Object.keys(en).sort());
  assert.deepEqual(Object.keys(it.errors).sort(), Object.keys(en.errors).sort());
});

test("the privacy notice says once that the public register is a blockchain", () => {
  const { it, en } = allKeys();
  for (const text of [it.privacy, en.privacy]) assert.equal(text.match(/blockchain/g).length, 1);
});
