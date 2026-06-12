import { useState, useEffect } from "react";
import { usePortfolio } from "./hooks/usePortfolio";
import { isValidAddress } from "./utils/api";
import SearchBar from "./components/SearchBar";
import PortfolioDashboard from "./components/PortfolioDashboard";
import LoadingScreen from "./components/LoadingScreen";
import LandingHero from "./components/LandingHero";

const DEMO_ADDRESS = "0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045"; // vitalik.eth

export default function App() {
  const [address, setAddress]   = useState("");
  const [apiKey,  setApiKey]    = useState(() => localStorage.getItem("moralis_key") || "");
  const [queried, setQueried]   = useState(null);
  const { data, loading, error, progress, fetch } = usePortfolio();

  // Persist API key
  useEffect(() => {
    if (apiKey) localStorage.setItem("moralis_key", apiKey);
  }, [apiKey]);

  const handleSearch = (addr, key) => {
    if (!isValidAddress(addr)) return;
    setQueried(addr);
    fetch(addr, key || apiKey);
  };

  const handleDemo = () => handleSearch(DEMO_ADDRESS, apiKey);

  return (
    <div className="app">
      <div className="bg-grid" />
      <div className="bg-glow" />

      <header className="header">
        <div className="logo" onClick={() => { setQueried(null); }}>
          <span className="logo-icon">⬡</span>
          <span className="logo-text">ChainView</span>
          <span className="logo-badge">BETA</span>
        </div>
        {queried && (
          <SearchBar
            address={address}
            setAddress={setAddress}
            apiKey={apiKey}
            setApiKey={setApiKey}
            onSearch={handleSearch}
            compact
          />
        )}
        <div className="header-right">
          <span className="chain-pills">
            {["ETH","POLY","BASE","ARB","BNB"].map(c => (
              <span key={c} className="chain-pill">{c}</span>
            ))}
          </span>
        </div>
      </header>

      <main className="main">
        {!queried && !loading && (
          <LandingHero
            address={address}
            setAddress={setAddress}
            apiKey={apiKey}
            setApiKey={setApiKey}
            onSearch={handleSearch}
            onDemo={handleDemo}
          />
        )}

        {loading && <LoadingScreen progress={progress} />}

        {error && !loading && (
          <div className="error-card">
            <div className="error-icon">⚠</div>
            <div className="error-title">Something went wrong</div>
            <div className="error-msg">{error}</div>
            <button className="retry-btn" onClick={() => handleSearch(queried, apiKey)}>
              Try Again
            </button>
          </div>
        )}

        {data && !loading && (
          <PortfolioDashboard data={data} onNewSearch={() => setQueried(null)} />
        )}
      </main>

      <footer className="footer">
        <span>ChainView · Powered by Moralis & CoinGecko · Data is read-only</span>
      </footer>
    </div>
  );
}
