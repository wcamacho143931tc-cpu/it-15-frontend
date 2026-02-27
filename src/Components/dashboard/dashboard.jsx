import React from 'react';
import './dashboard.css';

const Dashboard = () => {
  // Mock data for the dashboard stats
  const stats = [
    { label: 'Total Users', value: '1,250', icon: '👤' },
    { label: 'Revenue', value: '$12,400', icon: '💰' },
    { label: 'Active Sessions', value: '42', icon: '📈' },
  ];

  return (
    <div className="dashboard-wrapper">
      {/* Sidebar */}
      <nav className="sidebar">
        <div className="sidebar-header">
          <h3>AdminPanel</h3>
        </div>
        <ul className="nav-links">
          <li className="active">Dashboard</li>
          <li>Analytics</li>
          <li>Settings</li>
          <li>Logout</li>
        </ul>
      </nav>

      {/* Main Content */}
      <main className="main-content">
        <header className="content-header">
          <h1>Dashboard Overview</h1>
        </header>

        <div className="stats-grid">
          {stats.map((stat, index) => (
            <div key={index} className="stat-card">
              <span className="stat-icon">{stat.icon}</span>
              <div className="stat-info">
                <p>{stat.label}</p>
                <h2>{stat.value}</h2>
              </div>
            </div>
          ))}
        </div>

        <div className="recent-activity">
          <h3>Recent Activity</h3>
          <div className="activity-placeholder">
            <p>No recent activities to display.</p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;