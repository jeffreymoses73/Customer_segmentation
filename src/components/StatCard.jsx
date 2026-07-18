export default function StatCard({ title, value, subtitle, color, icon }) {
  return (
    <div className="stat-card" style={{ borderLeftColor: color }}>
      <div className="stat-icon-wrapper" style={{ backgroundColor: color + "18" }}>
        <span className="stat-icon" style={{ color }}>{icon}</span>
      </div>
      <div className="stat-body">
        <div className="stat-title">{title}</div>
        <div className="stat-value" style={{ color }}>{value}</div>
        {subtitle && <div className="stat-subtitle">{subtitle}</div>}
      </div>
    </div>
  );
}
