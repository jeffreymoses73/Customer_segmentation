import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts";

const COLORS = ["#3b82f6", "#ec4899"];

export default function GenderChart({ data }) {
  const counts = ["Male", "Female"].map(g => ({
    name: g,
    value: data.filter(c => c.gender === g).length,
  }));

  return (
    <div className="chart-container">
      <h3 className="chart-title">Gender Distribution</h3>
      <ResponsiveContainer width="100%" height={280}>
        <PieChart>
          <Pie
            data={counts}
            cx="50%"
            cy="50%"
            innerRadius={50}
            outerRadius={90}
            paddingAngle={4}
            dataKey="value"
          >
            {counts.map((_, i) => (
              <Cell key={i} fill={COLORS[i]} stroke="none" />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 8, color: "#1e293b", boxShadow: "0 4px 12px rgba(0,0,0,0.08)" }}
          />
          <Legend
            formatter={(val) => <span style={{ color: "#475569" }}>{val}</span>}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
