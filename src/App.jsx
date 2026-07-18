import { useState, useMemo } from "react";
import { customers, stats } from "./data/customers";
import StatCard from "./components/StatCard";
import Filters from "./components/Filters";
import SegmentPieChart from "./components/SegmentPieChart";
import PurchaseBySegmentChart from "./components/PurchaseBySegmentChart";
import GenderChart from "./components/GenderChart";
import IncomeVsPurchaseChart from "./components/IncomeVsPurchaseChart";
import AgeGroupChart from "./components/AgeGroupChart";
import DataTable from "./components/DataTable";
import "./App.css";

const defaultFilters = {
  segments: [],
  genders: [],
  ageGroups: [],
  purchaseMin: null,
  purchaseMax: null,
};

function App() {
  const [filters, setFilters] = useState(defaultFilters);

  const filtered = useMemo(() => {
    return customers.filter(c => {
      if (filters.segments.length && !filters.segments.includes(c.segment)) return false;
      if (filters.genders.length && !filters.genders.includes(c.gender)) return false;
      if (filters.ageGroups.length && !filters.ageGroups.includes(c.ageGroup)) return false;
      if (filters.purchaseMin !== null && c.amount < filters.purchaseMin) return false;
      if (filters.purchaseMax !== null && c.amount > filters.purchaseMax) return false;
      return true;
    });
  }, [filters]);

  const fStats = {
    total: filtered.length,
    avgAmount: filtered.length
      ? filtered.reduce((s, c) => s + c.amount, 0) / filtered.length
      : 0,
    avgIncome: filtered.length
      ? filtered.reduce((s, c) => s + c.income, 0) / filtered.length
      : 0,
    highValueCount: filtered.filter(c => c.segment === "High Value").length,
  };

  const isFiltered = filters.segments.length || filters.genders.length ||
    filters.ageGroups.length || filters.purchaseMin !== null || filters.purchaseMax !== null;

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="brand-icon">◈</div>
          <div>
            <div className="brand-name">SegmentPro</div>
            <div className="brand-sub">Customer Analytics</div>
          </div>
        </div>
        <div className="sidebar-filter-title">Filters</div>
        <Filters filters={filters} onChange={setFilters} />
        {isFiltered && (
          <button className="clear-all-btn" onClick={() => setFilters(defaultFilters)}>
            Clear All Filters
          </button>
        )}
        <div className="sidebar-info">
          <div className="sidebar-info-item">
            <span>Dataset</span>
            <span>50 customers</span>
          </div>
          <div className="sidebar-info-item">
            <span>Source</span>
            <span>CustomerData.csv</span>
          </div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <h1>Customer Segmentation Dashboard</h1>
          <p>Interactive analysis based on purchasing behavior</p>
        </header>

        <section className="stats-row">
          <StatCard
            title="Total Customers"
            value={fStats.total}
            subtitle={isFiltered ? "filtered" : "all records"}
            color="#3b82f6"
            icon="👥"
          />
          <StatCard
            title="Avg Purchase"
            value={`$${Math.round(fStats.avgAmount).toLocaleString()}`}
            subtitle="per customer"
            color="#22c55e"
            icon="🛒"
          />
          <StatCard
            title="Avg Income"
            value={`$${Math.round(fStats.avgIncome).toLocaleString()}`}
            subtitle="per customer"
            color="#8b5cf6"
            icon="💰"
          />
          <StatCard
            title="High Value"
            value={fStats.highValueCount}
            subtitle={`${Math.round((fStats.highValueCount / fStats.total) * 100)}% of filtered`}
            color="#f59e0b"
            icon="⭐"
          />
        </section>

        <section className="charts-grid">
          <SegmentPieChart data={filtered} />
          <PurchaseBySegmentChart data={filtered} />
          <GenderChart data={filtered} />
          <AgeGroupChart data={filtered} />
          <div className="chart-container chart-full">
            <IncomeVsPurchaseChart data={filtered} />
          </div>
        </section>

        <section className="table-section">
          <DataTable data={filtered} />
        </section>
      </main>
    </div>
  );
}

export default App;
