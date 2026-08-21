import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { complaintService } from '../services/api';

const HomePage = () => {
  const { user, isAuthenticated } = useContext(AuthContext);
  const [stats, setStats] = useState({ total: 0, pending: 0, assigned: 0, closed: 0 });
  const [recentComplaints, setRecentComplaints] = useState([]);

  useEffect(() => {
    if (isAuthenticated && user?.role === 'SuperAdmin') {
      complaintService.getStats()
        .then(res => setStats(res.data || { total: 0, pending: 0, assigned: 0, closed: 0 }))
        .catch(() => {});
      
      complaintService.getAll()
        .then(res => {
          const complaints = res.data || [];
          setRecentComplaints(complaints.slice(0, 10));
        })
        .catch(() => {});
    }
  }, [isAuthenticated, user]);

  const formatDateTime = (dateString) => {
    const date = new Date(dateString);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    
    const timeStr = date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    
    if (date.toDateString() === today.toDateString()) {
      return `Today, ${timeStr}`;
    } else if (date.toDateString() === yesterday.toDateString()) {
      return `Yesterday, ${timeStr}`;
    } else {
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) + `, ${timeStr}`;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Pending': return '#f59e0b';
      case 'Assigned': return '#0ea5e9';
      case 'In-Progress': return '#8b5cf6';
      case 'Onhold': return '#f97316';
      case 'Closed': return '#10b981';
      default: return '#64748b';
    }
  };

  // SuperAdmin gets overview page
  if (isAuthenticated && user?.role === 'SuperAdmin') {
    return (
      <div className="overview-container">
        {/* Hero Section */}
        <div className="hero-section">
          <div className="hero-glow"></div>
          <div className="hero-content">
            <div className="hero-icon-wrapper">
              <div className="hero-icon">🎯</div>
              <div className="hero-icon-ring"></div>
            </div>
            <h1>Welcome to TMS</h1>
            <p className="hero-subtitle">Ticket Management System</p>
            <div className="hero-features">
              <span>📝 Easy Complaints</span>
              <span>⚡ Fast Response</span>
              <span>🔒 Secure</span>
            </div>
          </div>
        </div>

        {/* Welcome Card */}
        <div className="welcome-card">
          <div className="welcome-avatar">
            <span>{user?.username?.charAt(0).toUpperCase()}</span>
          </div>
          <div className="welcome-info">
            <h2>Hello, <span className="username">{user?.username}</span>! 👋</h2>
            <span className="role-badge">{user?.role}</span>
            <span className="date-display">{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}</span>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="stats-section">
          <h3 className="section-title">📊 Overview Statistics</h3>
          <div className="stats-grid">
            <div className="stat-card glass-card">
              <div className="stat-icon">📋</div>
              <div className="stat-number">{stats.total}</div>
              <div className="stat-name">Total Complaints</div>
            </div>
            <div className="stat-card glass-card">
              <div className="stat-icon">⏳</div>
              <div className="stat-number">{stats.pending}</div>
              <div className="stat-name">Pending</div>
            </div>
            <div className="stat-card glass-card">
              <div className="stat-icon">👤</div>
              <div className="stat-number">{stats.assigned}</div>
              <div className="stat-name">Assigned</div>
            </div>
            <div className="stat-card glass-card">
              <div className="stat-icon">✅</div>
              <div className="stat-number">{stats.closed}</div>
              <div className="stat-name">Closed</div>
            </div>
          </div>
        </div>

        {/* Recent Complaints */}
        <div className="recent-section">
          <h3 className="section-title">📋 Recent Complaints</h3>
          <div className="recent-table">
            <div className="table-header">
              <div className="col-type">Type</div>
              <div className="col-room">Room</div>
              <div className="col-status">Status</div>
              <div className="col-date">Date & Time</div>
            </div>
            <div className="table-body">
              {recentComplaints.length > 0 ? (
                recentComplaints.map((complaint) => (
                  <div key={complaint._id} className="table-row">
                    <div className="col-type">
                      <span className="complaint-type">{complaint.complaintType}</span>
                    </div>
                    <div className="col-room">
                      <span>{complaint.blockName} - {complaint.roomNumber}</span>
                    </div>
                    <div className="col-status">
                      <span className="status-badge" style={{ backgroundColor: `${getStatusColor(complaint.status)}20`, color: getStatusColor(complaint.status) }}>
                        {complaint.status}
                      </span>
                    </div>
                    <div className="col-date">
                      <span className="date-time">{formatDateTime(complaint.createdAt)}</span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="no-data">No complaints found</div>
              )}
            </div>
          </div>
        </div>

        <style>{`
          .overview-container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 24px;
          }

          .hero-section {
            position: relative;
            background: linear-gradient(135deg, rgba(99, 102, 241, 0.25) 0%, rgba(139, 92, 246, 0.25) 100%);
            backdrop-filter: blur(20px);
            border: 1px solid var(--mf-glass-border);
            border-radius: 24px;
            padding: 48px 32px;
            margin-bottom: 24px;
            text-align: center;
          }

          .hero-glow {
            position: absolute;
            top: -50px;
            left: 50%;
            transform: translateX(-50%);
            width: 400px;
            height: 200px;
            background: radial-gradient(ellipse, rgba(139, 92, 246, 0.3) 0%, transparent 70%);
          }

          .hero-icon-wrapper {
            position: relative;
            display: inline-block;
            margin-bottom: 16px;
          }

          .hero-icon {
            font-size: 64px;
            animation: bounce 2s ease-in-out infinite;
          }

          .hero-icon-ring {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 100px;
            height: 100px;
            border: 2px solid rgba(139, 92, 246, 0.5);
            border-radius: 50%;
            animation: ringPulse 2s ease-in-out infinite;
          }

          @keyframes bounce {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-10px); }
          }

          @keyframes ringPulse {
            0%, 100% { transform: translate(-50%, -50%) scale(1); opacity: 0.5; }
            50% { transform: translate(-50%, -50%) scale(1.1); opacity: 0.8; }
          }

          .hero-section h1 {
            background: var(--mf-gradient-main);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
            font-size: 2.5rem;
            font-weight: 800;
            margin-bottom: 8px;
          }

          .hero-subtitle {
            color: var(--mf-text-secondary);
            font-size: 1.2rem;
            margin-bottom: 16px;
          }

          .hero-features {
            display: flex;
            justify-content: center;
            gap: 12px;
            flex-wrap: wrap;
          }

          .hero-features span {
            background: rgba(255, 255, 255, 0.1);
            padding: 6px 14px;
            border-radius: 16px;
            font-size: 0.85rem;
            color: var(--mf-text-secondary);
          }

          .welcome-card {
            display: flex;
            align-items: center;
            gap: 20px;
            background: var(--mf-glass-bg);
            backdrop-filter: blur(20px);
            border: 1px solid var(--mf-glass-border);
            border-radius: 20px;
            padding: 24px;
            margin-bottom: 24px;
          }

          .welcome-avatar {
            width: 60px;
            height: 60px;
            background: var(--mf-gradient-main);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 24px;
            font-weight: 700;
            color: white;
          }

          .welcome-info h2 {
            color: var(--mf-text-primary);
            font-size: 1.4rem;
            margin-bottom: 6px;
          }

          .username {
            background: var(--mf-gradient-main);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
          }

          .role-badge {
            display: inline-block;
            background: rgba(139, 92, 246, 0.2);
            color: #a78bfa;
            padding: 4px 12px;
            border-radius: 16px;
            font-size: 0.8rem;
            font-weight: 600;
            margin-right: 8px;
          }

          .date-display {
            color: var(--mf-text-muted);
            font-size: 0.85rem;
          }

          .stats-section {
            margin-bottom: 24px;
          }

          .section-title {
            color: var(--mf-text-primary);
            font-size: 1.2rem;
            margin-bottom: 16px;
            font-weight: 600;
          }

          .stats-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 16px;
          }

          .stat-card {
            background: var(--mf-glass-bg);
            backdrop-filter: blur(20px);
            border: 1px solid var(--mf-glass-border);
            border-radius: 20px;
            padding: 24px;
            text-align: center;
            transition: var(--mf-transition);
          }

          .stat-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 15px 30px rgba(0, 0, 0, 0.3);
          }

          .stat-icon {
            font-size: 32px;
            margin-bottom: 8px;
          }

          .stat-number {
            font-size: 2.2rem;
            font-weight: 800;
            background: var(--mf-gradient-main);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
            margin-bottom: 4px;
          }

          .stat-name {
            color: var(--mf-text-secondary);
            font-size: 0.9rem;
          }

          .recent-section {
            margin-bottom: 24px;
          }

          .recent-table {
            background: var(--mf-glass-bg);
            backdrop-filter: blur(20px);
            border: 1px solid var(--mf-glass-border);
            border-radius: 20px;
            overflow: hidden;
          }

          .table-header {
            display: grid;
            grid-template-columns: 1.5fr 1fr 1fr 1.5fr;
            gap: 16px;
            padding: 16px 20px;
            background: var(--mf-gradient-main);
            font-weight: 600;
            font-size: 0.8rem;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            color: white;
          }

          .table-body {
            max-height: 400px;
            overflow-y: auto;
          }

          .table-row {
            display: grid;
            grid-template-columns: 1.5fr 1fr 1fr 1.5fr;
            gap: 16px;
            padding: 16px 20px;
            border-bottom: 1px solid var(--mf-glass-border);
            align-items: center;
            transition: var(--mf-transition);
          }

          .table-row:last-child {
            border-bottom: none;
          }

          .table-row:hover {
            background: var(--mf-bg-card-hover);
          }

          .complaint-type {
            color: var(--mf-text-primary);
            font-weight: 500;
          }

          .col-room {
            color: var(--mf-text-secondary);
          }

          .status-badge {
            display: inline-block;
            padding: 4px 12px;
            border-radius: 16px;
            font-size: 0.75rem;
            font-weight: 600;
          }

          .date-time {
            color: var(--mf-text-muted);
            font-size: 0.85rem;
          }

          .no-data {
            padding: 40px;
            text-align: center;
            color: var(--mf-text-muted);
          }

          @media (max-width: 768px) {
            .table-header, .table-row {
              grid-template-columns: 1fr 1fr;
              gap: 8px;
            }
            
            .col-date {
              grid-column: span 2;
            }
          }
        `}</style>
      </div>
    );
  }

  // Regular users and non-authenticated get simple welcome
  return (
    <div className="welcome-container">
      <div className="welcome-card">
        <div className="welcome-icon">🎯</div>
        <h1>Welcome to TMS</h1>
        <p className="welcome-subtitle">Ticket Management System</p>

        {isAuthenticated ? (
          <div className="user-welcome">
            <p className="greeting">Hello, <strong>{user?.username}</strong>!</p>
            <p className="role">Role: {user?.role}</p>
          </div>
        ) : (
          <div className="login-prompt">
            <p>Please login to access the system</p>
            <a href="/login" className="btn-primary">Login</a>
          </div>
        )}
      </div>

      <style>{`
        .welcome-container {
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: calc(100vh - 100px);
          padding: 20px;
        }

        .welcome-card {
          background: var(--mf-glass-bg);
          backdrop-filter: blur(20px);
          border: 1px solid var(--mf-glass-border);
          border-radius: 24px;
          padding: 60px 48px;
          text-align: center;
          box-shadow: var(--mf-glass-shadow);
          max-width: 500px;
          width: 100%;
        }

        .welcome-icon {
          font-size: 80px;
          margin-bottom: 20px;
          animation: bounce 2s ease-in-out infinite;
        }

        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }

        .welcome-card h1 {
          background: var(--mf-gradient-main);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          font-size: 2.5rem;
          font-weight: 800;
          margin-bottom: 8px;
        }

        .welcome-subtitle {
          color: var(--mf-text-secondary);
          font-size: 1.2rem;
          margin-bottom: 32px;
        }

        .user-welcome {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 16px;
          padding: 24px;
        }

        .greeting {
          color: var(--mf-text-primary);
          font-size: 1.3rem;
          margin-bottom: 8px;
        }

        .greeting strong {
          background: var(--mf-gradient-main);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .role {
          color: var(--mf-text-muted);
          font-size: 0.95rem;
        }

        .login-prompt {
          padding: 20px 0;
        }

        .login-prompt p {
          color: var(--mf-text-secondary);
          margin-bottom: 24px;
          font-size: 1.05rem;
        }

        .btn-primary {
          display: inline-block;
          padding: 14px 36px;
          font-size: 1rem;
        }
      `}</style>
    </div>
  );
};

export default HomePage;
