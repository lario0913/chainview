import { useState, useCallback } from "react";
import {
  CHAINS,
  fetchTokenBalances,
  fetchNativeBalance,
  fetchNFTCount,
  fetchTransactions,
  fetchPrices,
  formatBalance,
} from "../utils/api";

export function usePortfolio() {
  const [data,    setData]    = useState(null);
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState(null);
  const [progress, setProgress] = useState({ done: 0, total: 0, chain: "" });

  const fetch = useCallback(async (address, apiKey) => {
    setLoading(true);
    setError(null);
    setData(null);

    const chainList = Object.values(CHAINS);
    setProgress({ done: 0, total: chainList.length, chain: "" });

    try {
      const chainResults = {};
      let allSymbols = chainList.map(c => c.symbol);

      // Fetch all chains in parallel per chain
      await Promise.all(chainList.map(async (chain, i) => {
        setProgress(p => ({ ...p, chain: chain.name }));

        const [tokens, nativeRaw, nftCount, txs] = await Promise.all([
          fetchTokenBalances(address, chain, apiKey),
          fetchNativeBalance(address, chain, apiKey),
          fetchNFTCount(address, chain, apiKey),
          fetchTransactions(address, chain, apiKey),
        ]);

        // Collect token symbols for price lookup
        tokens.forEach(t => { if (t.symbol) allSymbols.push(t.symbol.toUpperCase()); });

        chainResults[chain.moralisChain] = {
          chain,
          tokens,
          nativeRaw,
          nftCount,
          txs,
        };

        setProgress(p => ({ ...p, done: p.done + 1 }));
      }));

      // Fetch all prices at once
      const prices = await fetchPrices([...new Set(allSymbols)]);

      // Build final portfolio structure
      let totalUSD = 0;
      const chains = {};

      for (const [key, res] of Object.entries(chainResults)) {
        const { chain, tokens, nativeRaw, nftCount, txs } = res;

        // Native token value
        const nativeBal = Number(nativeRaw) / 1e18;
        const nativePrice = prices[chain.symbol]?.usd || 0;
        const nativeUSD = nativeBal * nativePrice;

        // ERC20 tokens value
        const tokenList = tokens.map(t => {
          const bal = Number(t.balance) / Math.pow(10, Number(t.decimals || 18));
          const price = prices[t.symbol?.toUpperCase()]?.usd || 0;
          const usd = bal * price;
          return { ...t, balanceFormatted: bal, usd, price };
        }).filter(t => t.balanceFormatted > 0);

        const chainUSD = nativeUSD + tokenList.reduce((s, t) => s + t.usd, 0);
        totalUSD += chainUSD;

        chains[key] = {
          chain,
          nativeBal,
          nativeUSD,
          nativePrice,
          tokens: tokenList,
          nftCount,
          txs,
          totalUSD: chainUSD,
        };
      }

      setData({ address, chains, totalUSD, prices, fetchedAt: new Date() });
    } catch (e) {
      setError(e.message || "Failed to fetch portfolio. Check your API key and address.");
    } finally {
      setLoading(false);
    }
  }, []);

  return { data, loading, error, progress, fetch };
}
