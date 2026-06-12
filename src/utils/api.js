// ── Chain config ──────────────────────────────────────────────────────────────
export const CHAINS = {
  eth: {
    id: "0x1",
    name: "Ethereum",
    symbol: "ETH",
    color: "#627EEA",
    icon: "⟠",
    moralisChain: "eth",
    explorerUrl: "https://etherscan.io",
  },
  polygon: {
    id: "0x89",
    name: "Polygon",
    symbol: "MATIC",
    color: "#8247E5",
    icon: "⬡",
    moralisChain: "polygon",
    explorerUrl: "https://polygonscan.com",
  },
  base: {
    id: "0x2105",
    name: "Base",
    symbol: "ETH",
    color: "#0052FF",
    icon: "🔵",
    moralisChain: "base",
    explorerUrl: "https://basescan.org",
  },
  arbitrum: {
    id: "0xa4b1",
    name: "Arbitrum",
    symbol: "ETH",
    color: "#12AAFF",
    icon: "◈",
    moralisChain: "arbitrum",
    explorerUrl: "https://arbiscan.io",
  },
  bsc: {
    id: "0x38",
    name: "BNB Chain",
    symbol: "BNB",
    color: "#F3BA2F",
    icon: "◆",
    moralisChain: "bsc",
    explorerUrl: "https://bscscan.com",
  },
};

// ── API proxy call (uses Netlify function in prod, direct in dev) ─────────────

const IS_DEV = import.meta.env.DEV;

const moralisFetch = async (path, apiKey) => {
  let url, headers = { accept: "application/json" };

  if (IS_DEV && apiKey) {
    // Local dev: call Moralis directly using the key from the UI
    url = `https://deep-index.moralis.io/api/v2.2${path}`;
    headers["X-API-Key"] = apiKey;
  } else {
    // Production: call our Netlify proxy (API key is secret on server)
    const encoded = encodeURIComponent(path);
    url = `/api/moralis?path=${encoded}`;
  }

  const res = await fetch(url, { headers });
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  return res.json();
};

// ── Data fetchers ─────────────────────────────────────────────────────────────

export const fetchTokenBalances = async (address, chain, apiKey) => {
  try {
    const data = await moralisFetch(
      `/${address}/erc20?chain=${chain.moralisChain}&limit=20`,
      apiKey
    );
    return (data.result || []).filter(t => t.possible_spam !== true);
  } catch { return []; }
};

export const fetchNativeBalance = async (address, chain, apiKey) => {
  try {
    const data = await moralisFetch(
      `/${address}/balance?chain=${chain.moralisChain}`,
      apiKey
    );
    return data.balance || "0";
  } catch { return "0"; }
};

export const fetchNFTCount = async (address, chain, apiKey) => {
  try {
    const data = await moralisFetch(
      `/${address}/nft?chain=${chain.moralisChain}&limit=1`,
      apiKey
    );
    return data.total || 0;
  } catch { return 0; }
};

export const fetchTransactions = async (address, chain, apiKey) => {
  try {
    const data = await moralisFetch(
      `/${address}?chain=${chain.moralisChain}&limit=5`,
      apiKey
    );
    return data.result || [];
  } catch { return []; }
};

// ── CoinGecko price API (free, no key needed) ─────────────────────────────────

const COINGECKO_IDS = {
  ETH:   "ethereum",
  MATIC: "matic-network",
  BNB:   "binancecoin",
  USDC:  "usd-coin",
  USDT:  "tether",
  WETH:  "weth",
  WBTC:  "wrapped-bitcoin",
  DAI:   "dai",
  LINK:  "chainlink",
  UNI:   "uniswap",
  AAVE:  "aave",
  ARB:   "arbitrum",
};

export const fetchPrices = async (symbols) => {
  try {
    const ids = [...new Set(symbols.map(s => COINGECKO_IDS[s?.toUpperCase()]).filter(Boolean))];
    if (!ids.length) return {};
    const res = await fetch(
      `https://api.coingecko.com/api/v3/simple/price?ids=${ids.join(",")}&vs_currencies=usd&include_24hr_change=true`
    );
    const data = await res.json();
    const prices = {};
    for (const [sym, id] of Object.entries(COINGECKO_IDS)) {
      if (data[id]) prices[sym] = { usd: data[id].usd, change24h: data[id].usd_24h_change };
    }
    return prices;
  } catch { return {}; }
};

// ── Helpers ───────────────────────────────────────────────────────────────────

export const formatBalance = (raw, decimals = 18, display = 4) => {
  try {
    const n = Number(raw) / Math.pow(10, Number(decimals));
    if (n === 0) return "0";
    if (n < 0.0001) return "< 0.0001";
    return n.toLocaleString(undefined, { maximumFractionDigits: display });
  } catch { return "0"; }
};

export const formatUSD = (n) => {
  if (!n || isNaN(n)) return "$0.00";
  if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(2)}M`;
  if (n >= 1_000) return `$${(n / 1_000).toFixed(2)}K`;
  return `$${Number(n).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
};

export const shortAddr = (addr) =>
  addr ? `${addr.slice(0, 6)}…${addr.slice(-4)}` : "";

export const isValidAddress = (addr) => /^0x[0-9a-fA-F]{40}$/.test(addr);

export const timeAgo = (dateStr) => {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
};
