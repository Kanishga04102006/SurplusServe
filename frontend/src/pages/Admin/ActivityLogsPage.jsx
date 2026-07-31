import React, { useState, useEffect } from 'react';
import { FiList, FiDownload, FiRefreshCw } from 'react-icons/fi';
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
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const LIMIT = 50;

  useEffect(() => {
    fetchLogs();
  }, [page]);

  const fetchLogs = async () => {
    try {
      setLoading(true);
      const res = await api.get(`/admin/logs?limit=${LIMIT}&page=${page}`);
      setLogs(res.data.data);
      setTotal(res.data.total || 0);
    } catch (err) {
      toast.error('Failed to load activity logs');
    } finally {
      setLoading(false);
    }
  };

  const getRoleBadgeVariant = (role) => {
    if (role === 'Admin') return 'warning';
    if (role === 'Food Provider') return 'success';
    if (role === 'NGO') return 'primary';
    return 'neutral';
  };

  const handleExport = () => {
    if (!logs.length) return;
    const headers = ['Date & Time', 'User', 'Role', 'Action'];
    const csvContent = [
      headers.join(','),
      ...logs.map(l => [
        format(new Date(l.time), 'yyyy-MM-dd HH:mm:ss'),
        `"${l.user?.name || 'Unknown'}"`,
        l.user?.role || '',
        `"${l.action}"`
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

  const totalPages = Math.ceil(total / LIMIT);

  return (
    <div className="admin-page animate-fade-in">
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <Breadcrumb />
          <h1 className="page-header__title" style={{ marginTop: '8px' }}>Activity Logs</h1>
          <p className="page-header__subtitle">System-wide audit trail — {total} total entries</p>
        </div>
        
        <div style={{ display: 'flex', gap: '12px' }}>
          <Button variant="secondary" icon={<FiRefreshCw />} onClick={fetchLogs} isLoading={loading}>Refresh</Button>
          <Button icon={<FiDownload />} onClick={handleExport} disabled={!logs.length}>Export CSV</Button>
        </div>
      </div>

      <div className="card" style={{ padding: 0 }}>
        {loading ? (
          <div style={{ padding: '64px', textAlign: 'center' }}><Spinner /></div>
        ) : (
          <>
            <Table 
              data={logs}
              columns={[
                {
                  header: 'Date & Time',
                  render: (row) => (
                    <span className="text-meta" style={{ whiteSpace: 'nowrap' }}>
                      {format(new Date(row.time), 'dd MMM yyyy, HH:mm')}
                    </span>
                  )
                },
                {
                  header: 'User',
                  render: (row) => (
                    <div>
                      <div style={{ fontWeight: 500 }}>{row.user?.name || 'Unknown'}</div>
                      <div className="text-meta text-muted">{row.user?.email || ''}</div>
                    </div>
                  )
                },
                {
                  header: 'Role',
                  render: (row) => (
                    <Badge variant={getRoleBadgeVariant(row.user?.role)}>
                      {row.user?.role || 'Unknown'}
                    </Badge>
                  )
                },
                {
                  header: 'Action',
                  render: (row) => <span>{row.action}</span>
                },
              ]}
              emptyMessage="No activity logs found."
            />

            {totalPages > 1 && (
              <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', padding: '16px', borderTop: '1px solid var(--border)' }}>
                <Button
                  variant="secondary"
                  size="sm"
                  disabled={page === 1}
                  onClick={() => setPage(p => p - 1)}
                >
                  Previous
                </Button>
                <span style={{ display: 'flex', alignItems: 'center', fontSize: '14px', color: 'var(--text-muted)' }}>
                  Page {page} of {totalPages}
                </span>
                <Button
                  variant="secondary"
                  size="sm"
                  disabled={page === totalPages}
                  onClick={() => setPage(p => p + 1)}
                >
                  Next
                </Button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default ActivityLogsPage;
