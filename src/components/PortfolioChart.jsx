import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { formatUSD } from "../utils/api";

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const d = payload[0];
  return (
    <div className="chart-tooltip">
      <div className="ct-chain">{d.name}</div>
      <div className="ct-val">{formatUSD(d.value)}</div>
      <div className="ct-pct">{d.payload.pct}%</div>
    </div>
  );
};

export default function PortfolioChart({ data, total }) {
  const enriched = data.map(d => ({
    ...d,
    pct: total > 0 ? ((d.value / total) * 100).toFixed(1) : "0",
  }));

  return (
    <div className="chart-wrap">
      <ResponsiveContainer width="100%" height={260}>
        <PieChart>
          <Pie
            data={enriched}
            cx="50%"
            cy="50%"
            innerRadius={70}
            outerRadius={110}
            paddingAngle={3}
            dataKey="value"
          >
            {enriched.map((entry, i) => (
              <Cell key={i} fill={entry.color} stroke="transparent" />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend
            formatter={(val) => <span style={{ color: "#8a9ab0", fontSize: "0.8rem" }}>{val}</span>}
          />
        </PieChart>
      </ResponsiveContainer>

      {/* Center label */}
      <div className="chart-center">
        <div className="chart-center-label">Total</div>
        <div className="chart-center-val">{formatUSD(total)}</div>
      </div>
    </div>
  );
}
