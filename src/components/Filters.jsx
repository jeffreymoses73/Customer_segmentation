import { SEGMENTS, GENDERS, AGE_GROUPS } from "../data/customers";

export default function Filters({ filters, onChange }) {
  const toggle = (key, value) => {
    const arr = filters[key];
    const next = arr.includes(value)
      ? arr.filter(v => v !== value)
      : [...arr, value];
    onChange({ ...filters, [key]: next });
  };

  const clear = (key) => onChange({ ...filters, [key]: [] });

  const btn = (key, val, label) => {
    const active = filters[key].includes(val);
    return (
      <button
        key={val}
        className={`filter-btn ${active ? "active" : ""}`}
        onClick={() => toggle(key, val)}
      >
        {label || val}
      </button>
    );
  };

  return (
    <div className="filters">
      <div className="filter-group">
        <div className="filter-label">
          Segment
          {filters.segments.length > 0 && (
            <span className="filter-clear" onClick={() => clear("segments")}>clear</span>
          )}
        </div>
        <div className="filter-btns">
          {SEGMENTS.map(s => btn("segments", s, s.replace(" Value", "")))}
        </div>
      </div>
      <div className="filter-group">
        <div className="filter-label">
          Gender
          {filters.genders.length > 0 && (
            <span className="filter-clear" onClick={() => clear("genders")}>clear</span>
          )}
        </div>
        <div className="filter-btns">
          {GENDERS.map(g => btn("genders", g))}
        </div>
      </div>
      <div className="filter-group">
        <div className="filter-label">
          Age Group
          {filters.ageGroups.length > 0 && (
            <span className="filter-clear" onClick={() => clear("ageGroups")}>clear</span>
          )}
        </div>
        <div className="filter-btns">
          {AGE_GROUPS.map(g => btn("ageGroups", g.label))}
        </div>
      </div>
      <div className="filter-group">
        <div className="filter-label">
          Purchase Range
        </div>
        <div className="filter-range">
          <input
            type="number"
            placeholder="Min"
            value={filters.purchaseMin ?? ""}
            onChange={e => onChange({ ...filters, purchaseMin: e.target.value ? +e.target.value : null })}
          />
          <span>–</span>
          <input
            type="number"
            placeholder="Max"
            value={filters.purchaseMax ?? ""}
            onChange={e => onChange({ ...filters, purchaseMax: e.target.value ? +e.target.value : null })}
          />
        </div>
      </div>
    </div>
  );
}
