import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { SEGMENTS } from "../data/customers";

const COLORS = ["#22c55e", "#f59e0b", "#ef4444"];
const RADIAN = Math.PI / 180;

const renderLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
  const r = outerRadius + 30;
  const x = cx + r * Math.cos(-midAngle * RADIAN);
  const y = cy + r * Math.sin(-midAngle * RADIAN);
  return (
    <text x={x} y={y} fill="#475569" textAnchor={x > cx ? "start" : "end"} dominantBaseline="central" fontSize={13}>
      {(percent * 100).toFixed(0)}%
    </text>
  );
};

export default function SegmentPieChart({ data }) {
  const counts = SEGMENTS.map(seg => ({
    name: seg,
    value: data.filter(c => c.segment === seg).length,
  }));

  return (
    <div className="chart-container">
      <h3 className="chart-title">Customer Segment Distribution</h3>
      <ResponsiveContainer width="100%" height={320}>
        <PieChart>
          <Pie
            data={counts}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={100}
            paddingAngle={4}
            dataKey="value"
            label={renderLabel}
            labelLine={false}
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
