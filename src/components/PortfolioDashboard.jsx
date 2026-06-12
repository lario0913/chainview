import { useState } from "react";
import { formatUSD, shortAddr } from "../utils/api";
import PortfolioChart from "./PortfolioChart";
import ChainCard from "./ChainCard";
import TokenTable from "./TokenTable";

export default function PortfolioDashboard({ data, onNewSearch }) {
  const [activeChain, setActiveChain] = useState("all");

  const chains = Object.values(data.chains);
  const totalNFTs = chains.reduce((s, c) => s + c.nftCount, 0);
  const totalTokens = chains.reduce((s, c) => s + c.tokens.length, 0);

  // All tokens flattened with chain info
  const allTokens = chains.flatMap(c => c.tokens.map(t => ({
    ...t,
    chainName: c.chain.name,
    chainColor: c.chain.color,
    chainIcon: c.chain.icon,
  })));

  const displayChain = activeChain === "all" ? null : data.chains[activeChain];
  const displayTokens = activeChain === "all"
    ? allTokens
    : displayChain?.tokens.map(t => ({
        ...t,
        chainName: displayChain.chain.name,
        chainColor: displayChain.chain.color,
        chainIcon: displayChain.chain.icon,
      })) || [];

  // Chart data
  const chartData = chains
    .filter(c => c.totalUSD > 0)
    .map(c => ({ name: c.chain.name, value: c.totalUSD, color: c.chain.color }));

  return (
    <div className="dashboard">

      {/* Top bar */}
      <div className="dash-topbar">
        <div className="dash-address">
          <span className="dash-addr-label">Portfolio for</span>
          <span className="dash-addr">{shortAddr(data.address)}</span>
          <button
            className="copy-btn"
            onClick={() => navigator.clipboard.writeText(data.address)}
            title="Copy address"
          >⎘</button>
        </div>
        <button className="new-search-btn" onClick={onNewSearch}>
          ← New Search
        </button>
      </div>

      {/* Summary stats */}
      <div className="summary-grid">
        <div className="summary-card highlight">
          <div className="summary-label">Total Portfolio Value</div>
          <div className="summary-val big">{formatUSD(data.totalUSD)}</div>
          <div className="summary-sub">across {chains.length} chains</div>
        </div>
        <div className="summary-card">
          <div className="summary-label">Tokens Held</div>
          <div className="summary-val">{totalTokens + chains.length}</div>
          <div className="summary-sub">incl. native assets</div>
        </div>
        <div className="summary-card">
          <div className="summary-label">NFTs Owned</div>
          <div className="summary-val">{totalNFTs.toLocaleString()}</div>
          <div className="summary-sub">across all chains</div>
        </div>
        <div className="summary-card">
          <div className="summary-label">Active Chains</div>
          <div className="summary-val">{chains.filter(c => c.totalUSD > 0 || c.nativeBal > 0).length}</div>
          <div className="summary-sub">of {chains.length} scanned</div>
        </div>
      </div>

      {/* Chart + chain breakdown */}
      <div className="mid-grid">
        <div className="chart-card">
          <div className="card-title">Portfolio Distribution</div>
          {data.totalUSD > 0 ? (
            <PortfolioChart data={chartData} total={data.totalUSD} />
          ) : (
            <div className="empty-chart">No valued assets found</div>
          )}
        </div>

        <div className="chains-card">
          <div className="card-title">Chain Breakdown</div>
          <div className="chain-list">
            <button
              className={`chain-filter-btn ${activeChain === "all" ? "active" : ""}`}
              onClick={() => setActiveChain("all")}
            >
              All Chains — {formatUSD(data.totalUSD)}
            </button>
            {chains.map(c => (
              <ChainCard
                key={c.chain.moralisChain}
                chain={c}
                active={activeChain === c.chain.moralisChain}
                onClick={() => setActiveChain(
                  activeChain === c.chain.moralisChain ? "all" : c.chain.moralisChain
                )}
                totalUSD={data.totalUSD}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Token table */}
      <div className="tokens-card">
        <div className="card-title">
          {activeChain === "all" ? "All Tokens" : `${displayChain?.chain.name} Tokens`}
          <span className="token-count">{displayTokens.length}</span>
        </div>
        <TokenTable tokens={displayTokens} chains={data.chains} activeChain={activeChain} />
      </div>

      <div className="dash-footer">
        Last updated: {data.fetchedAt.toLocaleTimeString()} · Prices via CoinGecko
      </div>
    </div>
  );
}
