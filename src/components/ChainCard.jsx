import { formatUSD, formatBalance } from "../utils/api";

export default function ChainCard({ chain, active, onClick, totalUSD }) {
  const pct = totalUSD > 0 ? ((chain.totalUSD / totalUSD) * 100).toFixed(1) : "0";

  return (
    <button
      className={`chain-card-row ${active ? "active" : ""}`}
      onClick={onClick}
      style={{ "--chain-color": chain.chain.color }}
    >
      <div className="ccr-left">
        <span className="ccr-icon">{chain.chain.icon}</span>
        <div className="ccr-info">
          <div className="ccr-name">{chain.chain.name}</div>
          <div className="ccr-native">
            {formatBalance(chain.nativeBal * 1e18, 18, 4)} {chain.chain.symbol}
            {chain.nftCount > 0 && <span className="nft-badge">{chain.nftCount} NFTs</span>}
          </div>
        </div>
      </div>
      <div className="ccr-right">
        <div className="ccr-usd">{formatUSD(chain.totalUSD)}</div>
        <div className="ccr-bar-wrap">
          <div className="ccr-bar" style={{ width: `${pct}%` }} />
        </div>
        <div className="ccr-pct">{pct}%</div>
      </div>
    </button>
  );
}
