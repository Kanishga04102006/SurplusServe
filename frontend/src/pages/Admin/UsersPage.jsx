import React, { useState, useEffect } from 'react';
import { FiUsers, FiSearch, FiMoreVertical, FiCheck, FiX, FiTrash2 } from 'react-icons/fi';
import api from '../../services/api';
import Spinner from '../../components/ui/Spinner';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { Table, TableWrapper } from '../../components/ui/Table';
import Breadcrumb from '../../components/Breadcrumb/Breadcrumb';
import ConfirmDialog from '../../components/ui/ConfirmDialog';
import { toast } from 'react-toastify';
import './AdminPages.css';

const UsersPage = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  
  const [confirmState, setConfirmState] = useState({ isOpen: false, user: null, action: null });

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await api.get('/admin/users?limit=100');
      setUsers(res.data.data);
    } catch (err) {
      toast.error('Failed to load users');
    } finally {
      setLoading(false);
    }
  };

  const handleAction = async () => {
    const { user, action } = confirmState;
    try {
      if (action === 'toggleActive') {
        await api.put(`/admin/users/${user._id}`, { isActive: !user.isActive });
        toast.success(`User ${!user.isActive ? 'activated' : 'deactivated'} successfully`);
      } else if (action === 'delete') {
        await api.delete(`/admin/users/${user._id}`);
        toast.success('User deleted successfully');
      }
      fetchUsers();
    } catch (err) {
      toast.error(`Failed to ${action} user`);
    } finally {
      setConfirmState({ isOpen: false, user: null, action: null });
    }
  };

  const filteredUsers = users.filter(u => 
    u.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    u.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    u.organization?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="admin-page animate-fade-in">
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <Breadcrumb />
          <h1 className="page-header__title" style={{ marginTop: '8px' }}>User Management</h1>
          <p className="page-header__subtitle">Manage all platform users, roles, and access.</p>
        </div>
        
        <div className="search-bar" style={{ width: '300px' }}>
          <FiSearch className="search-bar__icon" />
          <input 
            type="text" 
            className="search-bar__input" 
            placeholder="Search by name, email, org..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="card" style={{ padding: 0 }}>
        {loading ? (
          <div style={{ padding: '64px', textAlign: 'center' }}><Spinner /></div>
        ) : (
          <Table 
            data={filteredUsers}
            columns={[
              { header: 'Name', render: (row) => (
                <div>
                  <div className="font-semibold">{row.name}</div>
                  <div className="text-meta text-muted">{row.email}</div>
                </div>
              ) },
              { header: 'Role', render: (row) => <Badge variant={row.role === 'NGO' ? 'info' : (row.role === 'Admin' ? 'danger' : 'neutral')}>{row.role}</Badge> },
              { header: 'Organization', accessor: 'organization' },
              { header: 'Status', render: (row) => <Badge variant={row.isActive ? 'success' : 'danger'}>{row.isActive ? 'Active' : 'Suspended'}</Badge> },
              { header: 'Joined', render: (row) => new Date(row.createdAt).toLocaleDateString() },
              { header: 'Actions', render: (row) => (
                <div style={{ display: 'flex', gap: '8px' }}>
                  <Button 
                    size="sm" 
                    variant={row.isActive ? 'warning' : 'success'}
                    onClick={() => setConfirmState({ isOpen: true, user: row, action: 'toggleActive' })}
                    title={row.isActive ? 'Suspend User' : 'Activate User'}
                  >
                    {row.isActive ? <FiX /> : <FiCheck />}
                  </Button>
                  <Button 
                    size="sm" 
                    variant="danger"
                    onClick={() => setConfirmState({ isOpen: true, user: row, action: 'delete' })}
                    title="Delete User"
                  >
                    <FiTrash2 />
                  </Button>
                </div>
              )}
            ]}
          />
        )}
      </div>

      <ConfirmDialog 
        isOpen={confirmState.isOpen}
        onClose={() => setConfirmState({ isOpen: false, user: null, action: null })}
        onConfirm={handleAction}
        title={confirmState.action === 'delete' ? 'Delete User' : (confirmState.user?.isActive ? 'Suspend User' : 'Activate User')}
        message={`Are you sure you want to ${confirmState.action === 'delete' ? 'delete' : (confirmState.user?.isActive ? 'suspend' : 'activate')} ${confirmState.user?.name}?`}
        confirmText="Confirm"
        isDestructive={confirmState.action === 'delete' || (confirmState.action === 'toggleActive' && confirmState.user?.isActive)}
      />
    </div>
  );
};

export default UsersPage;
