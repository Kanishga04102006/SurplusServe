import React, { useState, useEffect } from 'react';
import { FiPlus, FiList, FiClock, FiCheckCircle } from 'react-icons/fi';
import api from '../../../services/api';
import Spinner from '../../ui/Spinner';
import Badge from '../../ui/Badge';
import Button from '../../ui/Button';
import { Table } from '../../ui/Table';
import Drawer from '../../ui/Drawer';
import Input from '../../ui/Input';
import '../Dashboards.css';
import { toast } from 'react-toastify';

const ProviderDashboard = () => {
  const [stats, setStats] = useState({ totalDonations: 0, pendingApprovals: 0, completedDeliveries: 0 });
  const [myDonations, setMyDonations] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Add Donation Drawer
  const [isAddDrawerOpen, setIsAddDrawerOpen] = useState(false);
  const [addForm, setAddForm] = useState({
    foodName: '', quantity: '', unit: 'kg', description: '', expirationTime: '', pickupLocation: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const res = await api.get('/food/my-donations');
      const data = res.data.data;
      
      setMyDonations(data);
      
      setStats({
        totalDonations: data.length,
        pendingApprovals: data.filter(d => d.status === 'Reserved').length,
        completedDeliveries: data.filter(d => d.status === 'Delivered').length
      });
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await api.post('/food', addForm);
      toast.success('Food donation created successfully!');
      setIsAddDrawerOpen(false);
      fetchDashboardData();
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to create donation');
    } finally {
      setIsSubmitting(false);
    }
  };

  const approvePickup = async (donationId, pickupId) => {
    try {
      await api.put(`/pickups/${pickupId}/approve`);
      toast.success('Pickup approved!');
      fetchDashboardData();
    } catch (err) {
      toast.error('Failed to approve pickup');
    }
  };

  if (loading) return <div className="page-loader"><Spinner size="xl" /></div>;

  return (
    <div className="dashboard animate-fade-in">
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 className="page-header__title">Provider Dashboard</h1>
          <p className="page-header__subtitle">Manage your surplus food donations</p>
        </div>
        <Button onClick={() => setIsAddDrawerOpen(true)} icon={<FiPlus />}>Log Surplus</Button>
      </div>

      <div className="stat-cards">
        <div className="stat-card">
          <div className="stat-card__icon text-primary"><FiList /></div>
          <div className="stat-card__content">
            <div className="stat-card__label">Total Listed</div>
            <div className="stat-card__value">{stats.totalDonations}</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-card__icon text-warning"><FiClock /></div>
          <div className="stat-card__content">
            <div className="stat-card__label">Pending NGO Approvals</div>
            <div className="stat-card__value">{stats.pendingApprovals}</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-card__icon text-success"><FiCheckCircle /></div>
          <div className="stat-card__content">
            <div className="stat-card__label">Completed Deliveries</div>
            <div className="stat-card__value">{stats.completedDeliveries}</div>
          </div>
        </div>
      </div>

      <div className="dashboard-grid" style={{ gridTemplateColumns: '1fr' }}>
        <div className="card">
          <h3 className="text-section" style={{ marginBottom: '16px' }}>My Donations</h3>
          
          <Table 
            data={myDonations}
            columns={[
              { header: 'Food Item', accessor: 'foodName' },
              { header: 'Quantity', render: (row) => `${row.quantity} ${row.unit}` },
              { header: 'Status', render: (row) => <Badge variant={row.status === 'Available' ? 'success' : (row.status === 'Reserved' ? 'warning' : 'neutral')}>{row.status}</Badge> },
              { header: 'Listed On', render: (row) => new Date(row.createdAt).toLocaleDateString() },
              { header: 'Action', render: (row) => (
                  row.status === 'Reserved' && row.activePickupId ? (
                    <Button size="sm" onClick={() => approvePickup(row._id, row.activePickupId)}>Approve</Button>
                  ) : (
                    <span className="text-muted text-meta">No pending actions</span>
                  )
              )}
            ]}
            emptyMessage="You haven't listed any donations yet."
          />
        </div>
      </div>

      {/* QUICK ADD DRAWER */}
      <Drawer 
        isOpen={isAddDrawerOpen} 
        onClose={() => setIsAddDrawerOpen(false)}
        title="Log Surplus Food"
        footer={
          <div style={{ display: 'flex', gap: '12px', width: '100%' }}>
            <Button variant="ghost" onClick={() => setIsAddDrawerOpen(false)} style={{ flex: 1 }}>Cancel</Button>
            <Button onClick={handleAddSubmit} isLoading={isSubmitting} style={{ flex: 2 }}>Submit Donation</Button>
          </div>
        }
      >
        <form id="add-food-form" className="auth-form" style={{ gap: '16px' }}>
          <Input 
            label="Food Name" 
            value={addForm.foodName} 
            onChange={e => setAddForm({...addForm, foodName: e.target.value})} 
            required 
          />
          <div style={{ display: 'flex', gap: '12px' }}>
            <Input 
              type="number" 
              label="Quantity" 
              value={addForm.quantity} 
              onChange={e => setAddForm({...addForm, quantity: e.target.value})} 
              style={{ flex: 2 }}
              required 
            />
            <div className="form-group" style={{ flex: 1 }}>
              <select className="form-control" value={addForm.unit} onChange={e => setAddForm({...addForm, unit: e.target.value})}>
                <option value="kg">kg</option>
                <option value="liters">liters</option>
                <option value="servings">servings</option>
                <option value="packets">packets</option>
              </select>
            </div>
          </div>
          <Input 
            type="datetime-local" 
            label="Expiration Time" 
            value={addForm.expirationTime} 
            onChange={e => setAddForm({...addForm, expirationTime: e.target.value})} 
            floating={false}
            required 
          />
          <Input 
            label="Pickup Location" 
            value={addForm.pickupLocation} 
            onChange={e => setAddForm({...addForm, pickupLocation: e.target.value})} 
            required 
          />
          <Input 
            type="textarea" 
            label="Description (Optional)" 
            value={addForm.description} 
            onChange={e => setAddForm({...addForm, description: e.target.value})} 
            rows={3}
          />
        </form>
      </Drawer>
    </div>
  );
};

export default ProviderDashboard;
