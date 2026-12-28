// Universal Profile through a wallet "connector" exposing an EIP-1193 request():
//  - "extension": the UP Browser Extension (window.lukso; window.ethereum as a fallback);
//  - "announced": a ChainIntegrate wallet that announces itself to the page (EIP-6963): the UP Wallet extension, and
//    ChainIntegrate Account (its extension, or this site opened inside its Android app);
//  - "walletconnect": an app on the phone, UP Wallet or LUKSO's, through WalletConnect (wc.js).
// Only three things are asked of the wallet: the UP address, a signature of the statement, and the
// renounce() transaction sent by the UP itself.

// keccak256("renounce()")[0:4], checked against the contract ABI by the tests
export const RENOUNCE_SELECTOR = "0xb15be2f5";

export class WalletError extends Error {
  constructor(code) {
    super(code);
    this.code = code;
  }
}

/** The UP Browser Extension, or null when it is not installed. */
export function extensionWallet() {
  const p = window.lukso ?? window.ethereum ?? null;
  if (!p) return null;
  return {
    kind: "extension",
    request: (args) => p.request(args),
    onAccountsChanged: (cb) => p.on?.("accountsChanged", cb),
    disconnect: async () => {},
  };
}

// EIP-6963. Only these two wallets are offered from their announcement: the page has a button of its own for each,
// and any other wallet that announces itself is ignored. The name shown is ours, never the announced one.
export const ANNOUNCED_WALLETS = { upWallet: "it.chainintegrate.upwallet", account: "it.chainintegrate.account" };
const ANNOUNCED_NAMES = { upWallet: "UP Wallet", account: "ChainIntegrate Account" };
const announced = new Map(); // rdns -> provider
const announceListeners = new Set();

/** Starts listening and asks the wallets to announce themselves (they may also do it later). */
export function discoverWallets() {
  window.addEventListener("eip6963:announceProvider", (e) => {
    const { info, provider } = e.detail ?? {};
    if (!Object.values(ANNOUNCED_WALLETS).includes(info?.rdns) || typeof provider?.request !== "function") return;
    if (announced.get(info.rdns) === provider) return;
    announced.set(info.rdns, provider);
    for (const cb of [...announceListeners]) cb();
  });
  window.dispatchEvent(new Event("eip6963:requestProvider"));
}

/** Calls cb when a wallet announces itself; returns the function that stops it. */
export function onWalletAnnounced(cb) {
  announceListeners.add(cb);
  return () => announceListeners.delete(cb);
}

/** The announced wallet ("upWallet" or "account"), or null when it has not announced itself. */
export function announcedWallet(which) {
  const p = announced.get(ANNOUNCED_WALLETS[which]);
  if (!p) return null;
  return {
    kind: "announced",
    which,
    peerName: ANNOUNCED_NAMES[which],
    request: (args) => p.request(args),
    onAccountsChanged: (cb) => p.on?.("accountsChanged", cb),
    disconnect: async () => {},
  };
}

/** This site is open inside the ChainIntegrate Account app (known at once, before the account announces itself). */
export const insideAccountApp = () => Boolean(window.ChainIntegrateAccountApp);

/** As above, and the account is ready to connect: no other wallet can be reached from there. */
export const inAccountApp = () => insideAccountApp() && announced.has(ANNOUNCED_WALLETS.account);

const wrap = async (fn) => {
  try {
    return await fn();
  } catch (e) {
    if (e instanceof WalletError) throw e;
    if (e?.code === 4001) throw new WalletError("WALLET_REJECTED");
    // ChainIntegrate Account: renouncing and erasing the data need an administrator device
    if (e?.code === 4100 && /admin_only/.test(e.message ?? "")) throw new WalletError("ADMIN_DEVICE_ONLY");
    throw new WalletError("WALLET_ERROR");
  }
};

const isAddr = (a) => typeof a === "string" && /^0x[0-9a-fA-F]{40}$/.test(a);

/** Asks the wallet for the UP and makes sure it is on the expected chain. */
export async function connectUp(p, chainId) {
  if (!p) throw new WalletError("NO_EXTENSION");
  return wrap(async () => {
    const accounts = await p.request({ method: "eth_requestAccounts" });
    const up = accounts?.[0];
    if (!isAddr(up)) throw new WalletError("NO_ACCOUNT");
    const current = parseInt(await p.request({ method: "eth_chainId" }), 16);
    if (current !== chainId) {
      try {
        await p.request({ method: "wallet_switchEthereumChain", params: [{ chainId: `0x${chainId.toString(16)}` }] });
      } catch (e) {
        if (e?.code === 4001) throw e;
        throw new WalletError("WRONG_CHAIN");
      }
      const after = parseInt(await p.request({ method: "eth_chainId" }), 16);
      if (after !== chainId) throw new WalletError("WRONG_CHAIN");
    }
    return up;
  });
}

const toHex = (text) => "0x" + Array.from(new TextEncoder().encode(text), (b) => b.toString(16).padStart(2, "0")).join("");

/** EIP-191 signature of the statement by a controller of the UP (checked by the backend with ERC-1271). */
export function signStatement(p, up, text) {
  return wrap(async () => {
    const sig = await p.request({ method: "personal_sign", params: [toHex(text), up] });
    if (typeof sig !== "string" || !/^0x[0-9a-fA-F]+$/.test(sig)) throw new WalletError("WALLET_ERROR");
    return sig;
  });
}

/** A transaction sent by the UP (the wallet executes it through the UP); returns the transaction hash. */
export function sendFromUp(p, up, to, data) {
  return wrap(async () => {
    const hash = await p.request({ method: "eth_sendTransaction", params: [{ from: up, to, data, value: "0x0" }] });
    if (typeof hash !== "string" || !/^0x[0-9a-fA-F]{64}$/.test(hash)) throw new WalletError("WALLET_ERROR");
    return hash;
  });
}

/** The UP calls renounce() on the badge contract; returns the transaction hash. */
export function renounce(p, up, contract) {
  return sendFromUp(p, up, contract, RENOUNCE_SELECTOR);
}
