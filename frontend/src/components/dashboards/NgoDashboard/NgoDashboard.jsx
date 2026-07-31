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
      const res = await api.get('/pickup'); // ✅ Fixed: was /pickups
      const data = res.data.data;
      
      setPickups(data);
      
      // ✅ Fixed: backend uses `requestStatus` field, not `status`
      setStats({
        activePickups: data.filter(d => d.requestStatus === 'Approved').length,
        completedPickups: data.filter(d => d.requestStatus === 'Completed').length,
        pendingApprovals: data.filter(d => d.requestStatus === 'Pending').length
      });
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const markCompleted = async (pickupId) => {
    try {
      // ✅ Fixed: was /pickups/{id}/complete — backend uses PUT /pickup/:id with body
      await api.put(`/pickup/${pickupId}`, { status: 'Completed' });
      toast.success('Pickup marked as completed!');
      fetchDashboardData();
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to update pickup status');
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
              // ✅ Fixed: backend populates as `foodDonation`, not `foodDonationId`
              { header: 'Food Item', render: (row) => row.foodDonation?.foodName || 'Unknown' },
              { header: 'Provider', render: (row) => row.foodDonation?.providerId?.organization || 'Unknown' },
              { header: 'Location', render: (row) => row.foodDonation?.pickupLocation || 'Unknown' },
              { header: 'Status', render: (row) => (
                  <Badge variant={
                    row.requestStatus === 'Completed' ? 'success' : 
                    (row.requestStatus === 'Approved' ? 'primary' : 
                    (row.requestStatus === 'Rejected' ? 'danger' : 'warning'))
                  }>
                    {row.requestStatus}
                  </Badge>
              )},
              { header: 'Action', render: (row) => (
                  row.requestStatus === 'Approved' ? (
                    <Button size="sm" onClick={() => markCompleted(row._id)}>Mark Completed</Button>
                  ) : row.requestStatus === 'Pending' ? (
                    <span className="text-muted text-meta"><FiClock /> Waiting approval</span>
                  ) : (
                    <span className="text-muted text-meta">No actions</span>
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

