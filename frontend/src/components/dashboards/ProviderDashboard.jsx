import { useState, useEffect } from 'react';
import api from '../../services/api';
import { toast } from 'react-toastify';
import { format } from 'date-fns';

const ProviderDashboard = () => {
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    foodName: '',
    category: '',
    quantity: '',
    unit: '',
    preparedAt: '',
    expiryAt: '',
    storageLocation: '',
    pickupLocation: ''
  });

  useEffect(() => {
    fetchDonations();
  }, []);

  const fetchDonations = async () => {
    try {
      // In a real app, backend would filter by providerId, or we pass providerId
      // Assuming backend /api/food filters or we can just fetch all and filter client side
      // Or we can add an endpoint /api/food/me
      const res = await api.get('/food');
      // For demo, we just show all if we assume they are filtered
      setDonations(res.data.data);
    } catch (error) {
      console.error(error);
    }
    setLoading(false);
  };

  const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async e => {
    e.preventDefault();
    try {
      await api.post('/food', formData);
      toast.success('Food donation created successfully');
      setShowModal(false);
      fetchDonations();
    } catch (error) {
      toast.error('Failed to create donation');
    }
  };

  if (loading) return <div className="skeleton" style={{ height: '300px' }}></div>;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2>My Donations</h2>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>+ Create Donation</button>
      </div>

      <div className="card">
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ textAlign: 'left', borderBottom: '1px solid #ddd' }}>
              <th style={{ padding: '1rem' }}>Food Name</th>
              <th style={{ padding: '1rem' }}>Quantity</th>
              <th style={{ padding: '1rem' }}>Status</th>
              <th style={{ padding: '1rem' }}>Expiry</th>
            </tr>
          </thead>
          <tbody>
            {donations.map(donation => (
              <tr key={donation._id} style={{ borderBottom: '1px solid #eee' }}>
                <td style={{ padding: '1rem' }}>{donation.foodName}</td>
                <td style={{ padding: '1rem' }}>{donation.quantity} {donation.unit}</td>
                <td style={{ padding: '1rem' }}>
                  <span className={`badge ${donation.status === 'Available' ? 'badge-green' : 'badge-gray'}`}>
                    {donation.status}
                  </span>
                </td>
                <td style={{ padding: '1rem' }}>{format(new Date(donation.expiryAt), 'PPp')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div style={modalOverlayStyle}>
          <div className="card fade-in" style={modalStyle}>
            <h3>Create Food Donation</h3>
            <form onSubmit={onSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '1rem' }}>
              <div>
                <label>Food Name</label>
                <input type="text" name="foodName" onChange={onChange} required style={inputStyle} />
              </div>
              <div>
                <label>Category</label>
                <input type="text" name="category" onChange={onChange} required style={inputStyle} />
              </div>
              <div>
                <label>Quantity</label>
                <input type="number" name="quantity" onChange={onChange} required style={inputStyle} />
              </div>
              <div>
                <label>Unit</label>
                <input type="text" name="unit" onChange={onChange} required style={inputStyle} />
              </div>
              <div>
                <label>Prepared At</label>
                <input type="datetime-local" name="preparedAt" onChange={onChange} required style={inputStyle} />
              </div>
              <div>
                <label>Expiry At</label>
                <input type="datetime-local" name="expiryAt" onChange={onChange} required style={inputStyle} />
              </div>
              <div>
                <label>Storage Location</label>
                <input type="text" name="storageLocation" onChange={onChange} required style={inputStyle} />
              </div>
              <div>
                <label>Pickup Location</label>
                <input type="text" name="pickupLocation" onChange={onChange} required style={inputStyle} />
              </div>
              <div style={{ gridColumn: '1 / -1', display: 'flex', gap: '1rem', justifyContent: 'flex-end', marginTop: '1rem' }}>
                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Create</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

const inputStyle = { width: '100%', padding: '0.8rem', borderRadius: '4px', border: '1px solid #ddd', marginTop: '0.5rem' };
const modalOverlayStyle = { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 };
const modalStyle = { width: '100%', maxWidth: '600px', maxHeight: '90vh', overflowY: 'auto' };

export default ProviderDashboard;
