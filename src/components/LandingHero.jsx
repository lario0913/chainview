import SearchBar from "./SearchBar";

export default function LandingHero({ address, setAddress, apiKey, setApiKey, onSearch, onDemo }) {
  return (
    <div className="hero">
      <div className="hero-tag">5 chains · Real-time prices · Free</div>
      <h1 className="hero-title">
        Track any wallet<br />
        <span className="hero-accent">across every chain</span>
      </h1>
      <p className="hero-sub">
        Paste any wallet address and instantly see token balances, NFTs,
        and USD values across Ethereum, Polygon, Base, Arbitrum and BNB Chain.
      </p>

      <SearchBar
        address={address}
        setAddress={setAddress}
        apiKey={apiKey}
        setApiKey={setApiKey}
        onSearch={onSearch}
      />

      <button className="demo-btn" onClick={onDemo}>
        <span>⚡</span> Try with Vitalik's wallet
      </button>

      <div className="chain-showcase">
        {[
          { icon: "⟠", name: "Ethereum",  color: "#627EEA" },
          { icon: "⬡", name: "Polygon",   color: "#8247E5" },
          { icon: "🔵", name: "Base",      color: "#0052FF" },
          { icon: "◈", name: "Arbitrum",  color: "#12AAFF" },
          { icon: "◆", name: "BNB Chain", color: "#F3BA2F" },
        ].map(c => (
          <div key={c.name} className="chain-card" style={{ "--chain-color": c.color }}>
            <span className="chain-card-icon">{c.icon}</span>
            <span className="chain-card-name">{c.name}</span>
          </div>
        ))}
      </div>

      <div className="features">
        {[
          { icon: "🪙", label: "Token balances" },
          { icon: "💰", label: "USD valuations" },
          { icon: "🖼", label: "NFT counts" },
          { icon: "📊", label: "Portfolio charts" },
          { icon: "🔍", label: "Any wallet" },
          { icon: "⚡", label: "No login needed" },
        ].map(f => (
          <div key={f.label} className="feature-pill">
            <span>{f.icon}</span> {f.label}
          </div>
        ))}
      </div>
    </div>
  );
}
