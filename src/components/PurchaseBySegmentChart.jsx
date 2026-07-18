import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { SEGMENTS } from "../data/customers";

const COLORS = ["#22c55e", "#f59e0b", "#ef4444"];

export default function PurchaseBySegmentChart({ data }) {
  const grouped = SEGMENTS.map(seg => {
    const items = data.filter(c => c.segment === seg);
    const avg = items.length ? items.reduce((s, c) => s + c.amount, 0) / items.length : 0;
    return { name: seg.replace(" Value", ""), avgAmount: Math.round(avg), count: items.length };
  });

  return (
    <div className="chart-container">
      <h3 className="chart-title">Avg Purchase Amount by Segment</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={grouped} barCategoryGap="30%">
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis dataKey="name" stroke="#94a3b8" tick={{ fill: "#64748b" }} />
          <YAxis stroke="#94a3b8" tick={{ fill: "#64748b" }} tickFormatter={v => `$${(v / 1000).toFixed(0)}k`} />
          <Tooltip
            contentStyle={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 8, color: "#1e293b", boxShadow: "0 4px 12px rgba(0,0,0,0.08)" }}
            formatter={(v) => [`$${v.toLocaleString()}`, "Avg Purchase"]}
          />
          <Bar dataKey="avgAmount" radius={[8, 8, 0, 0]}>
            {grouped.map((_, i) => (
              <rect key={i} fill={COLORS[i]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
