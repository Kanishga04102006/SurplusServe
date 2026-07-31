import React, { useState, useEffect } from 'react';
import { FiSearch, FiUsers, FiPackage, FiMapPin, FiMail, FiPhone, FiCheckCircle, FiXCircle } from 'react-icons/fi';
import api from '../../services/api';
import Spinner from '../../components/ui/Spinner';
import Badge from '../../components/ui/Badge';
import Breadcrumb from '../../components/Breadcrumb/Breadcrumb';
import { toast } from 'react-toastify';

const UserCard = ({ user }) => (
  <div className="card card--lift" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
      <div className="avatar" style={{ width: '48px', height: '48px', fontSize: '18px', flexShrink: 0, borderRadius: 'var(--radius-md)' }}>
        {user.name?.charAt(0)?.toUpperCase()}
      </div>
      <Badge variant={user.isActive ? 'success' : 'danger'}>
        {user.isActive ? <><FiCheckCircle style={{ marginRight: 4 }} />Active</> : <><FiXCircle style={{ marginRight: 4 }} />Inactive</>}
      </Badge>
    </div>

    <div>
      <div style={{ fontWeight: 600, fontSize: '15px', marginBottom: '2px' }}>{user.name}</div>
      <div className="text-meta text-muted">{user.organization}</div>
    </div>

    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
      <div className="text-meta" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
        <FiMail size={13} style={{ color: 'var(--color-text-muted)', flexShrink: 0 }} />
        <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{user.email}</span>
      </div>
      {user.phone && (
        <div className="text-meta" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <FiPhone size={13} style={{ color: 'var(--color-text-muted)', flexShrink: 0 }} />
          <span>{user.phone}</span>
        </div>
      )}
      {user.address && (
        <div className="text-meta" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <FiMapPin size={13} style={{ color: 'var(--color-text-muted)', flexShrink: 0 }} />
          <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{user.address}</span>
        </div>
      )}
    </div>

    <div style={{ marginTop: 'auto', paddingTop: '8px', borderTop: '1px solid var(--color-border)' }}>
      <span className="text-meta text-muted">
        Joined {new Date(user.createdAt).toLocaleDateString('en-IN', { year: 'numeric', month: 'short' })}
      </span>
    </div>
  </div>
);

const Network = () => {
  const [ngos, setNgos]         = useState([]);
  const [providers, setProviders] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [search, setSearch]     = useState('');
  const [activeTab, setActiveTab] = useState('ngos'); // 'ngos' | 'providers'

  useEffect(() => {
    const fetchNetwork = async () => {
      try {
        const [ngoRes, provRes] = await Promise.all([
          api.get('/admin/users?role=NGO&limit=100'),
          api.get('/admin/users?role=Food Provider&limit=100')
        ]);
        setNgos(ngoRes.data.data);
        setProviders(provRes.data.data);
      } catch (err) {
        toast.error('Failed to load network directory');
      } finally {
        setLoading(false);
      }
    };
    fetchNetwork();
  }, []);

  const filterList = (list) =>
    list.filter(u =>
      u.name?.toLowerCase().includes(search.toLowerCase()) ||
      u.organization?.toLowerCase().includes(search.toLowerCase()) ||
      u.address?.toLowerCase().includes(search.toLowerCase())
    );

  const displayList = filterList(activeTab === 'ngos' ? ngos : providers);

  return (
    <div className="animate-fade-in">
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <Breadcrumb />
          <h1 className="page-header__title" style={{ marginTop: '8px' }}>Network Directory</h1>
          <p className="page-header__subtitle">All participating NGOs and food providers on the platform</p>
        </div>
        <div className="search-bar" style={{ width: '280px' }}>
          <FiSearch className="search-bar__icon" />
          <input
            type="text"
            className="search-bar__input"
            placeholder="Search name, org, location..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Stat cards */}
      <div style={{ display: 'flex', gap: '12px', marginBottom: '24px' }}>
        <div className="stat-card" style={{ flex: 1 }}>
          <div className="stat-card__icon text-primary"><FiUsers /></div>
          <div className="stat-card__content">
            <div className="stat-card__label">Total NGOs</div>
            <div className="stat-card__value">{ngos.length}</div>
          </div>
        </div>
        <div className="stat-card" style={{ flex: 1 }}>
          <div className="stat-card__icon text-success"><FiPackage /></div>
          <div className="stat-card__content">
            <div className="stat-card__label">Food Providers</div>
            <div className="stat-card__value">{providers.length}</div>
          </div>
        </div>
        <div className="stat-card" style={{ flex: 1 }}>
          <div className="stat-card__icon text-warning"><FiCheckCircle /></div>
          <div className="stat-card__content">
            <div className="stat-card__label">Active Members</div>
            <div className="stat-card__value">{[...ngos, ...providers].filter(u => u.isActive).length}</div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '20px', borderBottom: '1px solid var(--color-border)', paddingBottom: '0' }}>
        {[
          { key: 'ngos', label: `Receiving Partners (NGOs)`, count: ngos.length },
          { key: 'providers', label: `Food Generation Points`, count: providers.length }
        ].map(tab => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            style={{
              padding: '10px 20px',
              border: 'none',
              background: 'none',
              cursor: 'pointer',
              fontWeight: activeTab === tab.key ? 600 : 400,
              color: activeTab === tab.key ? 'var(--color-primary)' : 'var(--color-text-muted)',
              borderBottom: activeTab === tab.key ? '2px solid var(--color-primary)' : '2px solid transparent',
              fontSize: '14px',
              transition: 'all 0.2s',
              marginBottom: '-1px'
            }}
          >
            {tab.label} <span style={{ marginLeft: '6px', opacity: 0.7 }}>({tab.count})</span>
          </button>
        ))}
      </div>

      {loading ? (
        <div style={{ padding: '64px', textAlign: 'center' }}><Spinner /></div>
      ) : displayList.length === 0 ? (
        <div className="empty-state" style={{ padding: '64px' }}>
          <FiUsers size={48} className="text-muted" />
          <p>No {activeTab === 'ngos' ? 'NGOs' : 'food providers'} found{search ? ' matching your search' : ''}.</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '16px' }}>
          {displayList.map(user => <UserCard key={user._id} user={user} />)}
        </div>
      )}
    </div>
  );
};

export default Network;
