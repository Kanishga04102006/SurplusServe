import React, { useState, useEffect } from 'react';
import { FiTruck, FiCheckCircle, FiClock, FiAlertTriangle } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import api from '../../../services/api';
import Spinner from '../../ui/Spinner';
import Badge from '../../ui/Badge';
import Button from '../../ui/Button';
import { Table } from '../../ui/Table';
import '../Dashboards.css';
import { toast } from 'react-toastify';

const NgoDashboard = () => {
  const [stats, setStats] = useState({ activePickups: 0, completedPickups: 0, pendingApprovals: 0 });
  const [pickups, setPickups] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const res = await api.get('/pickups'); // Assuming this gets my pickups if I am NGO
      const data = res.data.data;
      
      setPickups(data);
      
      setStats({
        activePickups: data.filter(d => d.status === 'Approved' || d.status === 'In Transit').length,
        completedPickups: data.filter(d => d.status === 'Completed').length,
        pendingApprovals: data.filter(d => d.status === 'Pending').length
      });
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const markCompleted = async (pickupId) => {
    try {
      await api.put(`/pickups/${pickupId}/complete`);
      toast.success('Pickup marked as completed!');
      fetchDashboardData();
    } catch (err) {
      toast.error('Failed to update pickup status');
    }
  };

  if (loading) return <div className="page-loader"><Spinner size="xl" /></div>;

  return (
    <div className="dashboard animate-fade-in">
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 className="page-header__title">NGO Dashboard</h1>
          <p className="page-header__subtitle">Manage your food pickups and deliveries</p>
        </div>
        <Button onClick={() => navigate('/board')} icon={<FiTruck />}>Find Food</Button>
      </div>

      <div className="stat-cards">
        <div className="stat-card">
          <div className="stat-card__icon text-warning"><FiClock /></div>
          <div className="stat-card__content">
            <div className="stat-card__label">Pending Provider Approval</div>
            <div className="stat-card__value">{stats.pendingApprovals}</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-card__icon text-primary"><FiTruck /></div>
          <div className="stat-card__content">
            <div className="stat-card__label">Active Pickups</div>
            <div className="stat-card__value">{stats.activePickups}</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-card__icon text-success"><FiCheckCircle /></div>
          <div className="stat-card__content">
            <div className="stat-card__label">Completed Deliveries</div>
            <div className="stat-card__value">{stats.completedPickups}</div>
          </div>
        </div>
      </div>

      <div className="dashboard-grid" style={{ gridTemplateColumns: '1fr' }}>
        <div className="card">
          <h3 className="text-section" style={{ marginBottom: '16px' }}>My Delivery Queue</h3>
          
          <Table 
            data={pickups}
            columns={[
              { header: 'Food Item', render: (row) => row.foodDonationId?.foodName || 'Unknown' },
              { header: 'Provider', render: (row) => row.foodDonationId?.providerId?.organization || 'Unknown' },
              { header: 'Location', render: (row) => row.foodDonationId?.pickupLocation || 'Unknown' },
              { header: 'Status', render: (row) => (
                  <Badge variant={
                    row.status === 'Completed' ? 'success' : 
                    (row.status === 'Approved' ? 'primary' : 
                    (row.status === 'Rejected' ? 'danger' : 'warning'))
                  }>
                    {row.status}
                  </Badge>
              )},
              { header: 'Action', render: (row) => (
                  row.status === 'Approved' || row.status === 'In Transit' ? (
                    <Button size="sm" onClick={() => markCompleted(row._id)}>Mark Completed</Button>
                  ) : (
                    row.status === 'Pending' ? (
                      <span className="text-muted text-meta"><FiClock /> Waiting approval</span>
                    ) : (
                      <span className="text-muted text-meta">No actions</span>
                    )
                  )
              )}
            ]}
            emptyMessage="You don't have any active pickup requests."
          />
        </div>
      </div>
    </div>
  );
};

export default NgoDashboard;
