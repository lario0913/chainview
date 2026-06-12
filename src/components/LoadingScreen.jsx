export default function LoadingScreen({ progress }) {
  const pct = progress.total > 0
    ? Math.round((progress.done / progress.total) * 100)
    : 0;

  return (
    <div className="loading-screen">
      <div className="loading-orb">
        <div className="loading-ring r1" />
        <div className="loading-ring r2" />
        <div className="loading-ring r3" />
        <span className="loading-pct">{pct}%</span>
      </div>
      <div className="loading-title">Scanning chains…</div>
      <div className="loading-chain">
        {progress.chain ? `Fetching ${progress.chain}` : "Initializing…"}
      </div>
      <div className="loading-bar-wrap">
        <div className="loading-bar" style={{ width: `${pct}%` }} />
      </div>
      <div className="loading-steps">
        {["Ethereum","Polygon","Base","Arbitrum","BNB Chain"].map((c, i) => (
          <span key={c} className={`loading-step ${i < progress.done ? "done" : i === progress.done ? "active" : ""}`}>
            {i < progress.done ? "✓" : "○"} {c}
          </span>
        ))}
      </div>
    </div>
  );
}
