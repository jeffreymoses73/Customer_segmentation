import { ScatterChart, Scatter, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, ZAxis } from "recharts";

const SEG_COLORS = { "High Value": "#22c55e", "Medium Value": "#f59e0b", "Low Value": "#ef4444" };

export default function IncomeVsPurchaseChart({ data }) {
  const scatterData = data.map(c => ({
    income: c.income,
    amount: c.amount,
    segment: c.segment,
    id: c.id,
  }));

  return (
    <div className="chart-container">
      <h3 className="chart-title">Income vs Purchase Amount</h3>
      <ResponsiveContainer width="100%" height={320}>
        <ScatterChart margin={{ top: 10, right: 20, bottom: 10, left: 10 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis
            type="number"
            dataKey="income"
            name="Income"
            stroke="#94a3b8"
            tick={{ fill: "#64748b" }}
            tickFormatter={v => `$${(v / 1000).toFixed(0)}k`}
          />
          <YAxis
            type="number"
            dataKey="amount"
            name="Purchase"
            stroke="#94a3b8"
            tick={{ fill: "#64748b" }}
            tickFormatter={v => `$${(v / 1000).toFixed(0)}k`}
          />
          <ZAxis range={[60, 60]} />
          <Tooltip
            contentStyle={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 8, color: "#1e293b", boxShadow: "0 4px 12px rgba(0,0,0,0.08)" }}
            formatter={(v, name) => [`$${v.toLocaleString()}`, name]}
          />
          <Scatter
            data={scatterData}
            fill="#22c55e"
            shape={(props) => {
              const { cx, cy, payload } = props;
              return <circle cx={cx} cy={cy} r={6} fill={SEG_COLORS[payload.segment]} opacity={0.7} />;
            }}
          />
        </ScatterChart>
      </ResponsiveContainer>
    </div>
  );
}
