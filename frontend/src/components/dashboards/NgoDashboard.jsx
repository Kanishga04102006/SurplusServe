import { useState, useEffect } from 'react';
import api from '../../services/api';
import { toast } from 'react-toastify';
import { formatDistanceToNow } from 'date-fns';
import { FaMapMarkerAlt, FaClock } from 'react-icons/fa';

const NgoDashboard = () => {
  const [availableFood, setAvailableFood] = useState([]);
  const [myRequests, setMyRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [foodRes, reqRes] = await Promise.all([
        api.get('/food?status=Available'),
        api.get('/pickup')
      ]);
      setAvailableFood(foodRes.data.data);
      setMyRequests(reqRes.data.data);
    } catch (error) {
      console.error(error);
    }
    setLoading(false);
  };

  const requestPickup = async (foodId) => {
    try {
      await api.post('/pickup', { foodDonationId: foodId });
      toast.success('Pickup requested successfully');
      fetchData();
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to request pickup');
    }
  };

  if (loading) return <div className="skeleton" style={{ height: '300px' }}></div>;

  return (
    <div>
      <div style={{ marginBottom: '3rem' }}>
        <h2>Available Food Donations</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem', marginTop: '1rem' }}>
          {availableFood.length === 0 ? <p>No food available.</p> : availableFood.map(food => (
            <div key={food._id} className="card">
              <h3>{food.foodName}</h3>
              <p><strong>Provider:</strong> {food.providerId?.name || 'Unknown'}</p>
              <p><strong>Quantity:</strong> {food.quantity} {food.unit}</p>
              <p><FaMapMarkerAlt /> {food.pickupLocation}</p>
              <p><FaClock /> Expiring in {formatDistanceToNow(new Date(food.expiryAt))}</p>
              <button 
                className="btn btn-primary" 
                style={{ width: '100%', marginTop: '1rem' }}
                onClick={() => requestPickup(food._id)}
              >
                Request Pickup
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <h2>My Pickup Requests</h2>
        <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '1rem' }}>
          <thead>
            <tr style={{ textAlign: 'left', borderBottom: '1px solid #ddd' }}>
              <th style={{ padding: '1rem' }}>Food</th>
              <th style={{ padding: '1rem' }}>Provider</th>
              <th style={{ padding: '1rem' }}>Status</th>
              <th style={{ padding: '1rem' }}>Requested At</th>
            </tr>
          </thead>
          <tbody>
            {myRequests.map(req => (
              <tr key={req._id} style={{ borderBottom: '1px solid #eee' }}>
                <td style={{ padding: '1rem' }}>{req.foodDonation?.foodName || 'N/A'}</td>
                <td style={{ padding: '1rem' }}>{req.foodDonation?.providerId?.name || 'N/A'}</td>
                <td style={{ padding: '1rem' }}>
                  <span className={`badge ${req.requestStatus === 'Approved' ? 'badge-green' : req.requestStatus === 'Pending' ? 'badge-yellow' : 'badge-gray'}`}>
                    {req.requestStatus}
                  </span>
                </td>
                <td style={{ padding: '1rem' }}>{formatDistanceToNow(new Date(req.requestedAt), { addSuffix: true })}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default NgoDashboard;
