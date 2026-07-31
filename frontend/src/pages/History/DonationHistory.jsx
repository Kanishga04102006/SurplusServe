import React, { useState, useEffect } from 'react';
import { FiDownload, FiSearch, FiCheckCircle, FiXCircle, FiClock, FiTruck } from 'react-icons/fi';
import { format } from 'date-fns';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import Spinner from '../../components/ui/Spinner';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { Table } from '../../components/ui/Table';
import Breadcrumb from '../../components/Breadcrumb/Breadcrumb';
import { toast } from 'react-toastify';

const statusVariant = (status) => {
  switch (status) {
    case 'Delivered':
    case 'Completed': return 'success';
    case 'Available':
    case 'Approved':  return 'primary';
    case 'Reserved':
    case 'Pending':   return 'warning';
    case 'Expired':
    case 'Cancelled':
    case 'Rejected':  return 'danger';
    default: return 'neutral';
  }
};

const DonationHistory = () => {
  const { user } = useAuth();
  const [records, setRecords]   = useState([]);
  const [loading, setLoading]   = useState(true);
  const [search, setSearch]     = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  const isProvider = user?.role === 'Food Provider';
  const isNgo      = user?.role === 'NGO';
  const isAdmin    = user?.role === 'Admin';

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      setLoading(true);
      if (isProvider) {
        const res = await api.get('/food/my/donations');
        setRecords(res.data.data.map(d => ({
          id: d._id,
          ref: d._id.slice(-6).toUpperCase(),
          date: d.createdAt,
          item: d.foodName,
          quantity: `${d.quantity} ${d.unit}`,
          category: d.category,
          location: d.pickupLocation,
          status: d.status,
          type: 'Donation'
        })));
      } else if (isNgo) {
        const res = await api.get('/pickup');
        setRecords(res.data.data.map(p => ({
          id: p._id,
          ref: p._id.slice(-6).toUpperCase(),
          date: p.createdAt,
          item: p.foodDonation?.foodName || 'Unknown',
          quantity: `${p.foodDonation?.quantity || '?'} ${p.foodDonation?.unit || ''}`,
          category: p.foodDonation?.category || '—',
          location: p.foodDonation?.pickupLocation || '—',
          status: p.requestStatus,
          type: 'Pickup'
        })));
      } else if (isAdmin) {
        // Admin sees all donations
        const res = await api.get('/admin/donations?limit=100');
        setRecords(res.data.data.map(d => ({
          id: d._id,
          ref: d._id.slice(-6).toUpperCase(),
          date: d.createdAt,
          item: d.foodName,
          quantity: `${d.quantity} ${d.unit}`,
          category: d.category,
          location: d.pickupLocation,
          status: d.status,
          provider: d.providerId?.name || '—',
          type: 'Donation'
        })));
      }
    } catch (err) {
      toast.error('Failed to load history');
    } finally {
      setLoading(false);
    }
  };

  const filtered = records.filter(r => {
    const matchesSearch = r.item.toLowerCase().includes(search.toLowerCase())
      || r.ref.toLowerCase().includes(search.toLowerCase())
      || r.location?.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = !statusFilter || r.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleExport = () => {
    if (!filtered.length) return;
    const headers = ['Ref', 'Date', 'Food Item', 'Category', 'Quantity', 'Location', 'Status', 'Type'];
    const csv = [
      headers.join(','),
      ...filtered.map(r => [
        r.ref,
        format(new Date(r.date), 'yyyy-MM-dd'),
        `"${r.item}"`,
        r.category,
        r.quantity,
        `"${r.location}"`,
        r.status,
        r.type
      ].join(','))
    ].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.setAttribute('download', `donation-history-${format(new Date(), 'yyyy-MM-dd')}.csv`);
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const allStatuses = [...new Set(records.map(r => r.status))].filter(Boolean);

  const columns = [
    { header: 'Ref #', render: r => <span className="font-medium text-muted">#{r.ref}</span> },
    { header: 'Date', render: r => format(new Date(r.date), 'dd MMM yyyy') },
    { header: 'Food Item', render: r => <span style={{ fontWeight: 500 }}>{r.item}</span> },
    { header: 'Quantity', accessor: 'quantity' },
    { header: 'Location', accessor: 'location' },
    ...(isAdmin ? [{ header: 'Provider', accessor: 'provider' }] : []),
    { header: 'Status', render: r => <Badge variant={statusVariant(r.status)}>{r.status}</Badge> },
  ];

  return (
    <div className="animate-fade-in">
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <Breadcrumb />
          <h1 className="page-header__title" style={{ marginTop: '8px' }}>
            {isProvider ? 'My Donation History' : isNgo ? 'My Pickup History' : 'All Donations'}
          </h1>
          <p className="page-header__subtitle">
            {filtered.length} record{filtered.length !== 1 ? 's' : ''} found
          </p>
        </div>
        <Button icon={<FiDownload />} onClick={handleExport} disabled={!filtered.length}>
          Export CSV
        </Button>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: '12px', marginBottom: '16px', flexWrap: 'wrap' }}>
        <div className="search-bar" style={{ width: '280px' }}>
          <FiSearch className="search-bar__icon" />
          <input
            type="text"
            className="search-bar__input"
            placeholder="Search by name, ref, location..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <select
          className="form-control"
          style={{ width: '160px' }}
          value={statusFilter}
          onChange={e => setStatusFilter(e.target.value)}
        >
          <option value="">All Statuses</option>
          {allStatuses.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      {/* Stats row */}
      <div style={{ display: 'flex', gap: '12px', marginBottom: '24px', flexWrap: 'wrap' }}>
        {[
          { label: 'Total', count: records.length, icon: <FiClock />, color: 'text-primary' },
          { label: 'Completed', count: records.filter(r => r.status === 'Delivered' || r.status === 'Completed').length, icon: <FiCheckCircle />, color: 'text-success' },
          { label: 'Active', count: records.filter(r => ['Available', 'Reserved', 'Approved'].includes(r.status)).length, icon: <FiTruck />, color: 'text-warning' },
          { label: 'Expired / Rejected', count: records.filter(r => ['Expired', 'Cancelled', 'Rejected'].includes(r.status)).length, icon: <FiXCircle />, color: 'text-danger' },
        ].map(stat => (
          <div key={stat.label} className="stat-card" style={{ flex: '1 1 140px', minWidth: '140px' }}>
            <div className={`stat-card__icon ${stat.color}`}>{stat.icon}</div>
            <div className="stat-card__content">
              <div className="stat-card__label">{stat.label}</div>
              <div className="stat-card__value">{stat.count}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="card" style={{ padding: 0 }}>
        {loading ? (
          <div style={{ padding: '64px', textAlign: 'center' }}><Spinner /></div>
        ) : (
          <Table
            data={filtered}
            columns={columns}
            emptyMessage="No records found."
          />
        )}
      </div>
    </div>
  );
};

export default DonationHistory;
