import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { FiFilter, FiSearch, FiMapPin, FiClock } from 'react-icons/fi';
import api from '../../services/api';
import Breadcrumb from '../../components/Breadcrumb/Breadcrumb';
import Badge from '../../components/ui/Badge';
import ShelfLifeMeter from '../../components/ui/ShelfLifeMeter';
import Spinner from '../../components/ui/Spinner';
import EmptyState from '../../components/ui/EmptyState';
import './DonationBoard.css';

const DonationBoard = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const searchParams = new URLSearchParams(location.search);
  const initialQuery = searchParams.get('q') || '';

  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState({ category: '', q: initialQuery });

  useEffect(() => {
    fetchDonations();
  }, [filter]);

  const fetchDonations = async () => {
    try {
      setLoading(true);
      const query = new URLSearchParams();
      if (filter.category) query.append('category', filter.category);
      if (filter.q) query.append('q', filter.q);
      
      // We want to fetch all relevant statuses for the board
      const res = await api.get(`/food?limit=100&${query.toString()}`);
      setDonations(res.data.data);
    } catch (err) {
      console.error('Failed to fetch board data', err);
    } finally {
      setLoading(false);
    }
  };

  const categories = ['Cooked Meal', 'Raw Ingredients', 'Packaged Food', 'Baked Goods', 'Fruits & Vegetables', 'Beverages', 'Snacks', 'Other'];
  
  const columns = [
    { id: 'Available', title: 'Available', statuses: ['Available'] },
    { id: 'Reserved', title: 'Reserved', statuses: ['Reserved'] },
    { id: 'Completed', title: 'Completed', statuses: ['Picked Up', 'Delivered'] },
    { id: 'Expired', title: 'Expired', statuses: ['Expired', 'Cancelled'] }
  ];

  return (
    <div className="board-page animate-fade-in">
      <div className="page-header">
        <Breadcrumb />
        <h1 className="page-header__title" style={{ marginTop: '8px' }}>Live Donation Board</h1>
        <p className="page-header__subtitle">Real-time tracking of surplus food from listing to delivery.</p>
      </div>

      <div className="filter-bar">
        <div className="search-bar" style={{ width: '300px' }}>
          <FiSearch className="search-bar__icon" />
          <input 
            type="text" 
            className="search-bar__input" 
            placeholder="Search food, location, tags..."
            value={filter.q}
            onChange={(e) => setFilter({ ...filter, q: e.target.value })}
          />
        </div>
        
        <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '4px' }}>
          <button 
            className={`filter-chip ${filter.category === '' ? 'filter-chip--active' : ''}`}
            onClick={() => setFilter({ ...filter, category: '' })}
          >
            All Categories
          </button>
          {categories.map(cat => (
            <button 
              key={cat}
              className={`filter-chip ${filter.category === cat ? 'filter-chip--active' : ''}`}
              onClick={() => setFilter({ ...filter, category: cat })}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="divider"></div>

      {loading ? (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '64px' }}>
          <Spinner size="xl" />
        </div>
      ) : (
        <div className="kanban-board scroll-x">
          {columns.map(col => {
            const colDonations = donations.filter(d => col.statuses.includes(d.status));
            return (
              <div key={col.id} className="kanban-column">
                <div className="kanban-column__header">
                  <div className="kanban-column__title">{col.title}</div>
                  <div className="kanban-column__count">{colDonations.length}</div>
                </div>
                
                {colDonations.length === 0 ? (
                  <div style={{ padding: '32px 16px', textAlign: 'center' }}>
                    <span className="text-meta text-muted">No {col.title.toLowerCase()} items</span>
                  </div>
                ) : (
                  colDonations.map(donation => (
                    <div 
                      key={donation._id} 
                      className="kanban-card"
                      onClick={() => navigate(`/food/${donation._id}`)}
                    >
                      {donation.foodImage && (
                        <img src={donation.foodImage} alt={donation.foodName} className="kanban-card__img" />
                      )}
                      <div className="kanban-card__title">{donation.foodName}</div>
                      
                      <div className="kanban-card__meta" style={{ marginBottom: '8px' }}>
                        <FiMapPin size={12} />
                        <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                          {donation.pickupLocation}
                        </span>
                      </div>
                      
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                        <Badge variant="neutral">{donation.quantity} {donation.unit}</Badge>
                        <Badge variant={donation.status === 'Available' ? 'success' : (donation.status.includes('Expired') ? 'danger' : 'warning')}>
                          {donation.status}
                        </Badge>
                      </div>

                      <ShelfLifeMeter percent={donation.shelfLifePercent} status={donation.shelfLifeStatus} />
                    </div>
                  ))
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default DonationBoard;
