// The search box for a profile, on the Verify page and on the admin page: an address goes straight on, a name gives a
// list. Names are chosen freely and are not unique, so the person always picks an address from the list, even when
// there is one result only.
import { api } from "./api.js";
import { h } from "./dom.js";
import { t } from "./i18n.js";

const isAddress = (a) => /^0x[0-9a-fA-F]{40}$/.test(a);

/**
 * @param input the text field; @param out where the list or an error is drawn; @param onAddress called with the address
 * @param ui {{notice, errorNotice, begin: () => number, current: (run: number) => boolean}} begin: shows "loading" and
 *   numbers the request; current: whether it is still the last one (only the last one draws)
 */
export async function findProfile(input, out, onAddress, { notice, errorNotice, begin, current }) {
  const text = input.value.trim();
  if (isAddress(text)) return onAddress(text);
  if (/^0x/i.test(text)) return out.replaceChildren(notice("err", t("invalidAddress")));
  if (text.replace(/^@/, "").split("#")[0].trim().length < 2) return out.replaceChildren(notice("err", t("nameTooShort")));
  const mine = begin();
  try {
    const { profiles } = await api.profiles(text);
    if (!current(mine)) return;
    if (!profiles.length) return out.replaceChildren(notice("warn", t("nameNone")));
    out.replaceChildren(h("section", { class: "panel", id: "nameResults" },
      h("h2", {}, t("nameResultsTitle")),
      h("p", { class: "small dim" }, t("nameWarning")),
      profiles.map((p) => h("button", { type: "button", class: "result", "data-up": p.up, onclick: () => { input.value = p.up; onAddress(p.up); } },
        h("strong", {}, `${p.name}#${p.up.slice(2, 6).toLowerCase()}`), h("code", {}, p.up))),
    ));
  } catch (e) {
    if (current(mine)) out.replaceChildren(errorNotice(e));
  }
}
