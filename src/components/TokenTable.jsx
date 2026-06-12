import { formatUSD, formatBalance } from "../utils/api";

export default function TokenTable({ tokens, chains, activeChain }) {
  // Include native balances
  const nativeRows = activeChain === "all"
    ? Object.values(chains).map(c => ({
        symbol: c.chain.symbol,
        name: `${c.chain.name} (Native)`,
        balanceFormatted: c.nativeBal,
        usd: c.nativeUSD,
        price: c.nativePrice,
        chainName: c.chain.name,
        chainColor: c.chain.color,
        chainIcon: c.chain.icon,
        isNative: true,
      }))
    : (() => {
        const c = Object.values(chains).find(c => c.chain.moralisChain === activeChain);
        return c ? [{
          symbol: c.chain.symbol,
          name: `${c.chain.name} (Native)`,
          balanceFormatted: c.nativeBal,
          usd: c.nativeUSD,
          price: c.nativePrice,
          chainName: c.chain.name,
          chainColor: c.chain.color,
          chainIcon: c.chain.icon,
          isNative: true,
        }] : [];
      })();

  const allRows = [...nativeRows, ...tokens]
    .filter(t => t.balanceFormatted > 0)
    .sort((a, b) => (b.usd || 0) - (a.usd || 0));

  if (!allRows.length) {
    return <div className="empty-table">No tokens found on this chain.</div>;
  }

  return (
    <div className="token-table-wrap">
      <table className="token-table">
        <thead>
          <tr>
            <th>Token</th>
            <th>Chain</th>
            <th className="right">Balance</th>
            <th className="right">Price</th>
            <th className="right">Value</th>
          </tr>
        </thead>
        <tbody>
          {allRows.map((t, i) => (
            <tr key={i} className="token-row">
              <td>
                <div className="token-name-cell">
                  <div className="token-avatar" style={{ background: t.chainColor + "22", color: t.chainColor }}>
                    {t.symbol?.slice(0,2).toUpperCase() || "?"}
                  </div>
                  <div>
                    <div className="token-sym">{t.symbol}</div>
                    <div className="token-full-name">{t.name?.slice(0, 28)}</div>
                  </div>
                </div>
              </td>
              <td>
                <span className="chain-tag" style={{ "--chain-color": t.chainColor }}>
                  {t.chainIcon} {t.chainName}
                </span>
              </td>
              <td className="right mono">
                {t.balanceFormatted < 0.0001
                  ? "< 0.0001"
                  : t.balanceFormatted.toLocaleString(undefined, { maximumFractionDigits: 4 })}
              </td>
              <td className="right mono">
                {t.price ? formatUSD(t.price) : <span className="text-dim">—</span>}
              </td>
              <td className="right">
                <span className={`usd-val ${t.usd > 0 ? "" : "text-dim"}`}>
                  {t.usd > 0 ? formatUSD(t.usd) : "—"}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
