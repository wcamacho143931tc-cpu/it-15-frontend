import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './dashboard.css';

const Dashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('DASHBOARD');

  const stats = [
    { label: 'System Revenue', value: '$12,896', change: '+3.47%', trend: 'up' },
    { label: 'Network Expense', value: '$6,886', change: '-1.47%', trend: 'down' },
    { label: 'Active Sessions', value: '1,874', change: '+2.54%', trend: 'up' },
    { label: 'Node Occupancy', value: '75%', change: '-2.37%', trend: 'down' },
  ];

  const handleSignOut = () => {
    if (window.confirm("Terminate System Session?")) {
      navigate('/');
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'USERS':
        return <div className="glass-tile"><h2>User Management</h2><p>Accessing encrypted user database...</p></div>;
      case 'ORDERS':
        return <div className="glass-tile"><h2>Order Logs</h2><p>Retrieving recent transaction protocols...</p></div>;
      case 'SETTINGS':
        return <div className="glass-tile"><h2>System Configuration</h2><p>Adjusting network parameters...</p></div>;
      case 'PROFILE':
        return <div className="glass-tile"><h2>Admin Profile</h2><p>ID: WYNDELL_01</p></div>;
      default:
        return (
          <>
            <section className="neon-stats-grid">
              {stats.map((stat, index) => (
                <div key={index} className="glass-tile">
                  <p className="tile-label">{stat.label}</p>
                  <div className="tile-main">
                    <h3>{stat.value}</h3>
                    <span className={`trend-indicator ${stat.trend}`}>{stat.change}</span>
                  </div>
                  <div className="glow-line"></div>
                </div>
              ))}
            </section>
            <section className="analytics-layout">
              <div className="glass-tile chart-wide">
                <h4>NETWORK TRAFFIC</h4>
                <div className="visual-placeholder"><div className="neon-line-graph"></div></div>
              </div>
              <div className="glass-tile list-narrow">
                <h4>ACTIVE LOGS</h4>
                <div className="system-logs">
                  <div className="log-entry"><span>Michelle Rivera</span> <span className="txt-cyan">ONLINE</span></div>
                  <div className="log-entry"><span>Arlene McCoy</span> <span className="txt-cyan">ONLINE</span></div>
                </div>
              </div>
            </section>
          </>
        );
    }
  };

  return (
    <div className="system-dashboard-wrapper">
      <aside className="system-sidebar">
        <div className="sidebar-brand">
          <div className="neon-square">W</div>
          <span>Wyndell</span>
        </div>

        <nav className="sidebar-links">
          {/* Group labels removed for a cleaner look */}
          <div className={`nav-link ${activeTab === 'DASHBOARD' ? 'active' : ''}`} onClick={() => setActiveTab('DASHBOARD')}>DASHBOARD</div>
          <div className={`nav-link ${activeTab === 'USERS' ? 'active' : ''}`} onClick={() => setActiveTab('USERS')}>USERS</div>
          <div className={`nav-link ${activeTab === 'ORDERS' ? 'active' : ''}`} onClick={() => setActiveTab('ORDERS')}>ORDERS</div>
          <div className={`nav-link ${activeTab === 'PROFILE' ? 'active' : ''}`} onClick={() => setActiveTab('PROFILE')}>PROFILE</div>
          <div className={`nav-link ${activeTab === 'SETTINGS' ? 'active' : ''}`} onClick={() => setActiveTab('SETTINGS')}>SETTINGS</div>
          <div className="nav-link logout-link" onClick={handleSignOut}>SIGN OUT</div>
        </nav>

        <div className="sidebar-bottom">
          <div className="user-profile-neon">
            {/* Redundant W icon and Status removed */}
            <div className="user-meta">
              <p className="name">ADMIN_USER</p>
            </div>
          </div>
        </div>
      </aside>

      <main className="system-content">
        <header className="system-header">
          <h1>{activeTab} OVERVIEW</h1>
          <div className="system-status-pill">
            <span className="pulse-dot"></span> AUTHENTICATION ACTIVE
          </div>
        </header>

        {renderContent()}
      </main>
    </div>
  );
};

export default Dashboard;