import { useState } from 'react'
import './App.css'

const initialData = [
  { label: 'Jan', revenue: 4000, users: 240 },
  { label: 'Feb', revenue: 3000, users: 320 },
  { label: 'Mar', revenue: 5000, users: 410 },
  { label: 'Apr', revenue: 4500, users: 380 },
  { label: 'May', revenue: 6000, users: 520 },
  { label: 'Jun', revenue: 5500, users: 490 },
]

function StatCard({ title, value, change }) {
  return (
    <div className="stat-card">
      <h3>{title}</h3>
      <div className="stat-value">{value}</div>
      <div className={`stat-change ${change >= 0 ? 'positive' : 'negative'}`}>
        {change >= 0 ? '+' : ''}{change}% vs last month
      </div>
    </div>
  )
}

function BarChart({ data }) {
  const max = Math.max(...data.map(d => d.revenue))
  return (
    <div className="chart">
      <h3>Monthly Revenue</h3>
      <div className="bar-chart">
        {data.map((d, i) => (
          <div key={i} className="bar-wrapper">
            <div className="bar" style={{ height: `${(d.revenue / max) * 100}%` }}>
              <span className="bar-value">${d.revenue}</span>
            </div>
            <span className="bar-label">{d.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function App() {
  const [activeTab, setActiveTab] = useState('overview')

  const total = initialData.reduce((s, d) => s + d.revenue, 0)
  const totalUsers = initialData.reduce((s, d) => s + d.users, 0)

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="sidebar-logo">Dashboard</div>
        <nav className="sidebar-nav">
          {['overview', 'analytics', 'users', 'settings'].map(tab => (
            <button
              key={tab}
              className={`sidebar-link ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </nav>
      </aside>

      <main className="main">
        <header className="topbar">
          <h2>{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}</h2>
          <div className="topbar-right">
            <span className="notification">🔔</span>
            <div className="avatar">JD</div>
          </div>
        </header>

        <div className="content">
          <div className="stats-grid">
            <StatCard title="Total Revenue" value={`$${total.toLocaleString()}`} change={12.5} />
            <StatCard title="Total Users" value={totalUsers.toLocaleString()} change={8.3} />
            <StatCard title="Active Projects" value="24" change={-2.1} />
            <StatCard title="Conversion Rate" value="3.2%" change={1.4} />
          </div>

          <BarChart data={initialData} />

          <div className="table-section">
            <h3>Recent Transactions</h3>
            <table className="data-table">
              <thead>
                <tr><th>User</th><th>Plan</th><th>Amount</th><th>Date</th></tr>
              </thead>
              <tbody>
                {[
                  { user: 'Alice Johnson', plan: 'Pro', amount: '$29', date: '2026-06-15' },
                  { user: 'Bob Smith', plan: 'Starter', amount: '$9', date: '2026-06-14' },
                  { user: 'Carol White', plan: 'Enterprise', amount: '$99', date: '2026-06-14' },
                  { user: 'David Lee', plan: 'Pro', amount: '$29', date: '2026-06-13' },
                ].map((row, i) => (
                  <tr key={i}>
                    <td>{row.user}</td>
                    <td><span className="badge">{row.plan}</span></td>
                    <td>{row.amount}</td>
                    <td>{row.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  )
}

export default App
