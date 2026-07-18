import { useState, useMemo } from "react";

const SEG_COLORS = {
  "High Value": "#22c55e",
  "Medium Value": "#f59e0b",
  "Low Value": "#ef4444",
};

export default function DataTable({ data }) {
  const [sort, setSort] = useState({ key: null, asc: true });
  const [search, setSearch] = useState("");

  const sorted = useMemo(() => {
    let arr = [...data];
    if (search) {
      const q = search.toLowerCase();
      arr = arr.filter(c =>
        c.id.toLowerCase().includes(q) ||
        c.gender.toLowerCase().includes(q) ||
        c.segment.toLowerCase().includes(q)
      );
    }
    if (sort.key) {
      arr.sort((a, b) => {
        const av = a[sort.key], bv = b[sort.key];
        return sort.asc ? (av > bv ? 1 : -1) : (av > bv ? -1 : 1);
      });
    }
    return arr;
  }, [data, sort, search]);

  const toggleSort = (key) => {
    setSort(s => ({ key, asc: s.key === key ? !s.asc : true }));
  };

  const arrow = (key) => {
    if (sort.key !== key) return "";
    return sort.asc ? " ▲" : " ▼";
  };

  return (
    <div className="table-wrapper">
      <div className="table-header">
        <h3 className="chart-title" style={{ margin: 0 }}>Customer Records</h3>
        <input
          className="table-search"
          placeholder="Search by ID, gender, segment..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th onClick={() => toggleSort("id")}>ID{arrow("id")}</th>
              <th onClick={() => toggleSort("age")}>Age{arrow("age")}</th>
              <th onClick={() => toggleSort("gender")}>Gender{arrow("gender")}</th>
              <th onClick={() => toggleSort("income")}>Income{arrow("income")}</th>
              <th onClick={() => toggleSort("amount")}>Purchase{arrow("amount")}</th>
              <th onClick={() => toggleSort("segment")}>Segment{arrow("segment")}</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map(c => (
              <tr key={c.id}>
                <td className="cell-id">{c.id}</td>
                <td>{c.age}</td>
                <td>{c.gender}</td>
                <td>${c.income.toLocaleString()}</td>
                <td>${c.amount.toLocaleString()}</td>
                <td>
                  <span
                    className="segment-badge"
                    style={{ backgroundColor: SEG_COLORS[c.segment] + "20", color: SEG_COLORS[c.segment], borderColor: SEG_COLORS[c.segment] + "40" }}
                  >
                    {c.segment}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="table-footer">{sorted.length} of {data.length} customers</div>
    </div>
  );
}
