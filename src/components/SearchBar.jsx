import { useState } from "react";
import { isValidAddress } from "../utils/api";

const IS_DEV = import.meta.env.DEV;

export default function SearchBar({ address, setAddress, apiKey, setApiKey, onSearch, compact }) {
  const [showKey, setShowKey] = useState(false);
  const [keyInput, setKeyInput] = useState(apiKey);

  const valid = isValidAddress(address);

  const submit = () => {
    if (!valid) return;
    if (keyInput !== apiKey) setApiKey(keyInput);
    onSearch(address, keyInput);
  };

  const onKey = (e) => { if (e.key === "Enter") submit(); };

  if (compact) {
    return (
      <div className="search-compact">
        <input
          className="search-input-sm"
          placeholder="0x wallet address…"
          value={address}
          onChange={e => setAddress(e.target.value)}
          onKeyDown={onKey}
        />
        <button className="search-btn-sm" onClick={submit} disabled={!valid}>
          Search
        </button>
      </div>
    );
  }

  return (
    <div className="search-wrap">
      <div className="search-box">
        <span className="search-icon">🔍</span>
        <input
          className="search-input"
          placeholder="Enter any wallet address (0x…)"
          value={address}
          onChange={e => setAddress(e.target.value)}
          onKeyDown={onKey}
          spellCheck={false}
        />
        <button className="search-btn" onClick={submit} disabled={!valid}>
          Track Wallet
        </button>
      </div>

      {/* Only show API key input in local dev — hidden in production */}
      {IS_DEV && (
        <div className="api-key-row">
          <span className="api-key-label">Moralis API Key <span className="dev-only-tag">dev only</span></span>
          <div className="api-key-input-wrap">
            <input
              className="api-key-input"
              type={showKey ? "text" : "password"}
              placeholder="Paste your free Moralis API key…"
              value={keyInput}
              onChange={e => setKeyInput(e.target.value)}
            />
            <button className="toggle-key" onClick={() => setShowKey(p => !p)}>
              {showKey ? "Hide" : "Show"}
            </button>
          </div>
          <a href="https://moralis.io" target="_blank" rel="noreferrer" className="get-key-link">
            Get free key ↗
          </a>
        </div>
      )}
    </div>
  );
}
