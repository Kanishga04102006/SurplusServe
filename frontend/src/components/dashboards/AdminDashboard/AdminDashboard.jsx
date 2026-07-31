import React, { useState, useEffect } from 'react';
import { FiUsers, FiBox, FiClock, FiActivity, FiTrendingUp } from 'react-icons/fi';
import api from '../../../services/api';
import Spinner from '../../ui/Spinner';
import Badge from '../../ui/Badge';
import { Table } from '../../ui/Table';
import '../Dashboards.css';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [recentUsers, setRecentUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [statsRes, usersRes] = await Promise.all([
        api.get('/admin/stats'),                          // ✅ correct backend route
        api.get('/admin/users?limit=5&sort=-createdAt')
      ]);
      setStats(statsRes.data.data);
      setRecentUsers(usersRes.data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="page-loader"><Spinner size="xl" /></div>;

  return (
    <div className="dashboard animate-fade-in">
      <div className="page-header">
        <h1 className="page-header__title">Admin Overview</h1>
        <p className="page-header__subtitle">Platform-wide metrics and recent activities</p>
      </div>

      <div className="stat-cards">
        <div className="stat-card">
          <div className="stat-card__icon text-primary"><FiUsers /></div>
          <div className="stat-card__content">
            <div className="stat-card__label">Total Users</div>
            <div className="stat-card__value">{stats?.usersCount || 0}</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-card__icon text-success"><FiBox /></div>
          <div className="stat-card__content">
            <div className="stat-card__label">Active Donations</div>
            <div className="stat-card__value">{stats?.availableCount || 0}</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-card__icon text-warning"><FiClock /></div>
          <div className="stat-card__content">
            <div className="stat-card__label">Pending Approvals</div>
            <div className="stat-card__value">{stats?.reservedCount || 0}</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-card__icon text-accent"><FiTrendingUp /></div>
          <div className="stat-card__content">
            <div className="stat-card__label">Total Deliveries</div>
            <div className="stat-card__value">{stats?.deliveredCount || 0}</div>
          </div>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="card">
          <div className="card__header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 className="text-section">Recent Users</h3>
            <button className="btn btn-ghost btn-sm" onClick={() => navigate('/admin/users')}>View All</button>
          </div>
          
          <Table 
            data={recentUsers}
            columns={[
              { header: 'Name', accessor: 'name' },
              { header: 'Role', render: (row) => <Badge variant={row.role === 'NGO' ? 'info' : (row.role === 'Admin' ? 'danger' : 'neutral')}>{row.role}</Badge> },
              { header: 'Status', render: (row) => <Badge variant={row.isActive ? 'success' : 'danger'}>{row.isActive ? 'Active' : 'Inactive'}</Badge> },
              { header: 'Joined', render: (row) => new Date(row.createdAt).toLocaleDateString() }
            ]}
          />
        </div>
        
        <div className="card">
          <h3 className="text-section" style={{ marginBottom: '16px' }}>System Health</h3>
          <div className="empty-state">
            <FiActivity size={48} className="text-muted" />
            <div className="text-label mt-2">All Systems Operational</div>
            <div className="text-meta text-muted">API Latency: ~45ms</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
