import React, { useState, useEffect } from 'react';
import { FiList, FiDownload, FiFilter } from 'react-icons/fi';
import api from '../../services/api';
import Spinner from '../../components/ui/Spinner';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { Table } from '../../components/ui/Table';
import Breadcrumb from '../../components/Breadcrumb/Breadcrumb';
import { toast } from 'react-toastify';
import { format } from 'date-fns';

const ActivityLogsPage = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLogs();
  }, []);

  const fetchLogs = async () => {
    try {
      setLoading(true);
      const res = await api.get('/admin/logs?limit=50'); // Needs backend route, assuming it returns recent food/pickups as "logs" or true logs if implemented
      // Since we don't have a dedicated audit log collection, we will simulate activity logs by fetching recent food donations and pickups and merging them.
      
      const [foodRes, pickupsRes] = await Promise.all([
        api.get('/food?limit=25&sort=-createdAt'),
        api.get('/pickups?limit=25&sort=-createdAt')
      ]);

      const foodLogs = foodRes.data.data.map(f => ({
        id: `f-${f._id}`,
        action: 'Food Listed',
        entity: f.foodName,
        user: f.providerId?.name || 'Unknown',
        role: 'Food Provider',
        date: f.createdAt,
        status: f.status
      }));

      const pickupLogs = pickupsRes.data.data.map(p => ({
        id: `p-${p._id}`,
        action: 'Pickup Requested',
        entity: p.foodDonationId?.foodName || 'Unknown Item',
        user: p.ngoId?.name || 'Unknown',
        role: 'NGO',
        date: p.createdAt,
        status: p.status
      }));

      const combined = [...foodLogs, ...pickupLogs].sort((a, b) => new Date(b.date) - new Date(a.date));
      setLogs(combined);
      
    } catch (err) {
      toast.error('Failed to load activity logs');
    } finally {
      setLoading(false);
    }
  };

  const handleExport = () => {
    // Basic CSV export logic
    const headers = ['Date', 'Action', 'Entity', 'User', 'Role', 'Status'];
    const csvContent = [
      headers.join(','),
      ...logs.map(l => [
        new Date(l.date).toISOString(),
        l.action,
        `"${l.entity}"`,
        `"${l.user}"`,
        l.role,
        l.status
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `activity-logs-${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="admin-page animate-fade-in">
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <Breadcrumb />
          <h1 className="page-header__title" style={{ marginTop: '8px' }}>Activity Logs</h1>
          <p className="page-header__subtitle">System-wide audit trail of actions</p>
        </div>
        
        <div style={{ display: 'flex', gap: '12px' }}>
          <Button variant="secondary" icon={<FiFilter />}>Filter</Button>
          <Button icon={<FiDownload />} onClick={handleExport}>Export CSV</Button>
        </div>
      </div>

      <div className="card" style={{ padding: 0 }}>
        {loading ? (
          <div style={{ padding: '64px', textAlign: 'center' }}><Spinner /></div>
        ) : (
          <Table 
            data={logs}
            columns={[
              { header: 'Date & Time', render: (row) => format(new Date(row.date), 'PPp') },
              { header: 'Action', render: (row) => <span className="font-medium">{row.action}</span> },
              { header: 'Entity', accessor: 'entity' },
              { header: 'User', render: (row) => (
                <div>
                  <div>{row.user}</div>
                  <div className="text-meta text-muted">{row.role}</div>
                </div>
              )},
              { header: 'Status', render: (row) => <Badge variant="neutral">{row.status}</Badge> },
            ]}
            emptyMessage="No activity logs found."
          />
        )}
      </div>
    </div>
  );
};

export default ActivityLogsPage;
