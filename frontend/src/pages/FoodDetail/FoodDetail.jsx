import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FiMapPin, FiClock, FiUser, FiInfo, FiCheck, FiArrowLeft, FiAlertTriangle } from 'react-icons/fi';
import { format } from 'date-fns';
import { toast } from 'react-toastify';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import Breadcrumb from '../../components/Breadcrumb/Breadcrumb';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import Spinner from '../../components/ui/Spinner';
import ConfirmDialog from '../../components/ui/ConfirmDialog';
import ShelfLifeMeter from '../../components/ui/ShelfLifeMeter';
import './FoodDetail.css';

const FoodDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const [food, setFood] = useState(null);
  const [loading, setLoading] = useState(true);
  const [requesting, setRequesting] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  useEffect(() => {
    fetchFoodDetails();
  }, [id]);

  const fetchFoodDetails = async () => {
    try {
      const res = await api.get(`/food/${id}`);
      setFood(res.data.data);
    } catch (err) {
      toast.error('Failed to load food details');
      navigate('/board');
    } finally {
      setLoading(false);
    }
  };

  const handleRequestPickup = async () => {
    setRequesting(true);
    try {
      await api.post('/pickups', { foodDonationId: id, notes: 'Available to pickup immediately.' });
      toast.success('Pickup request sent successfully');
      setShowConfirm(false);
      fetchFoodDetails(); // Refresh to get updated status
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to request pickup');
    } finally {
      setRequesting(false);
    }
  };

  if (loading) return <div className="page-loader"><Spinner size="xl" /></div>;
  if (!food) return null;

  const isNgo = user?.role === 'NGO';
  const isProvider = user?.role === 'Food Provider';
  const isOwner = isProvider && food.providerId?._id === user?._id;
  const canRequest = isNgo && food.status === 'Available';

  return (
    <div className="food-detail-page animate-fade-in">
      <div className="page-header">
        <Button variant="ghost" size="sm" onClick={() => navigate(-1)} icon={<FiArrowLeft />} style={{ marginBottom: '16px' }}>
          Back
        </Button>
        <Breadcrumb />
      </div>

      <div className="food-detail-grid">
        {/* LEFT COLUMN: Images & Description */}
        <div className="food-detail-main">
          <div className="food-detail-gallery">
            <div className="food-detail-img-main">
              {food.foodImage ? (
                <img src={food.foodImage} alt={food.foodName} />
              ) : (
                <div className="placeholder-img"><FiInfo size={48} /><span>No Image Provided</span></div>
              )}
            </div>
            {/* If we had multiple images, we'd list thumbnails here */}
          </div>

          <div className="card">
            <h2 className="text-section" style={{ marginBottom: '16px' }}>Description</h2>
            <p className="text-body text-secondary" style={{ whiteSpace: 'pre-line' }}>
              {food.description || 'No description provided.'}
            </p>

            <div className="divider" style={{ margin: '24px 0' }}></div>

            <h3 className="text-label" style={{ marginBottom: '12px' }}>Dietary & Safety Details</h3>
            <div className="tags-container">
              {food.tags && food.tags.map(tag => (
                <Badge key={tag} variant="info">{tag}</Badge>
              ))}
              {(!food.tags || food.tags.length === 0) && (
                <span className="text-meta text-muted">No specific tags.</span>
              )}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Info & Actions */}
        <div className="food-detail-sidebar">
          <div className="card">
            <div className="food-detail-header">
              <h1 className="food-title">{food.foodName}</h1>
              <Badge 
                variant={food.status === 'Available' ? 'success' : (food.status.includes('Expired') ? 'danger' : 'warning')} 
                style={{ fontSize: '14px', padding: '4px 12px' }}
              >
                {food.status}
              </Badge>
            </div>

            <div className="food-meta-list">
              <div className="food-meta-item">
                <div className="food-meta-icon"><FiInfo /></div>
                <div className="food-meta-text">
                  <div className="text-meta text-muted">Quantity</div>
                  <div className="font-semibold">{food.quantity} {food.unit}</div>
                </div>
              </div>
              <div className="food-meta-item">
                <div className="food-meta-icon"><FiUser /></div>
                <div className="food-meta-text">
                  <div className="text-meta text-muted">Provider</div>
                  <div className="font-semibold">{food.providerId?.organization || 'Unknown'}</div>
                </div>
              </div>
              <div className="food-meta-item">
                <div className="food-meta-icon"><FiMapPin /></div>
                <div className="food-meta-text">
                  <div className="text-meta text-muted">Pickup Location</div>
                  <div className="font-semibold">{food.pickupLocation}</div>
                </div>
              </div>
              <div className="food-meta-item">
                <div className="food-meta-icon"><FiClock /></div>
                <div className="food-meta-text">
                  <div className="text-meta text-muted">Listed On</div>
                  <div className="font-semibold">{format(new Date(food.createdAt), 'PPp')}</div>
                </div>
              </div>
            </div>

            <div style={{ marginTop: '24px' }}>
              <ShelfLifeMeter percent={food.shelfLifePercent} status={food.shelfLifeStatus} />
            </div>

            {canRequest && (
              <div style={{ marginTop: '32px' }}>
                <Button size="xl" style={{ width: '100%' }} onClick={() => setShowConfirm(true)}>
                  Request Pickup
                </Button>
              </div>
            )}
            
            {food.status === 'Reserved' && (
              <div className="alert alert-warning" style={{ marginTop: '24px' }}>
                <FiAlertTriangle /> This item has been reserved and is awaiting pickup.
              </div>
            )}
          </div>

          {/* STATUS TIMELINE */}
          <div className="card">
            <h3 className="text-label" style={{ marginBottom: '16px' }}>Status Timeline</h3>
            <div className="timeline">
              <div className="timeline-item timeline-item--completed">
                <div className="timeline-marker"><FiCheck size={10} /></div>
                <div className="timeline-content">
                  <div className="font-medium">Listed</div>
                  <div className="text-meta text-muted">{format(new Date(food.createdAt), 'PPp')}</div>
                </div>
              </div>
              
              <div className={`timeline-item ${food.status !== 'Available' ? 'timeline-item--completed' : ''}`}>
                <div className="timeline-marker">{food.status !== 'Available' && <FiCheck size={10} />}</div>
                <div className="timeline-content">
                  <div className="font-medium">Reserved</div>
                  <div className="text-meta text-muted">Waiting for NGO request</div>
                </div>
              </div>

              <div className={`timeline-item ${(food.status === 'Picked Up' || food.status === 'Delivered') ? 'timeline-item--completed' : ''}`}>
                <div className="timeline-marker">{(food.status === 'Picked Up' || food.status === 'Delivered') && <FiCheck size={10} />}</div>
                <div className="timeline-content">
                  <div className="font-medium">Picked Up</div>
                  <div className="text-meta text-muted">In transit to destination</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ConfirmDialog 
        isOpen={showConfirm} 
        onClose={() => setShowConfirm(false)}
        onConfirm={handleRequestPickup}
        title="Confirm Pickup Request"
        message={`Are you sure you want to claim ${food.quantity} ${food.unit} of ${food.foodName}? You will be responsible for picking it up from ${food.pickupLocation}.`}
        confirmText="Yes, Claim It"
        isDestructive={false}
        isLoading={requesting}
      />
    </div>
  );
};

export default FoodDetail;
