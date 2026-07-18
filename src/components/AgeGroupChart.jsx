import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { AGE_GROUPS } from "../data/customers";

export default function AgeGroupChart({ data }) {
  const grouped = AGE_GROUPS.map(g => ({
    name: g.label,
    count: data.filter(c => c.ageGroup === g.label).length,
  }));

  return (
    <div className="chart-container">
      <h3 className="chart-title">Customers by Age Group</h3>
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={grouped} barCategoryGap="25%">
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis dataKey="name" stroke="#94a3b8" tick={{ fill: "#64748b" }} />
          <YAxis stroke="#94a3b8" tick={{ fill: "#64748b" }} allowDecimals={false} />
          <Tooltip
            contentStyle={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 8, color: "#1e293b", boxShadow: "0 4px 12px rgba(0,0,0,0.08)" }}
          />
          <Bar dataKey="count" fill="#8b5cf6" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
