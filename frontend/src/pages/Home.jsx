import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import './Home.css';
import { formatDistanceToNow } from 'date-fns';
import { FaMapMarkerAlt, FaClock } from 'react-icons/fa';

const Home = () => {
  const [feed, setFeed] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeed = async () => {
      try {
        const res = await api.get('/food?status=Available');
        setFeed(res.data.data.slice(0, 6)); // Top 6 latest
      } catch (error) {
        console.error('Error fetching live feed', error);
      }
      setLoading(false);
    };

    fetchFeed();
    // Refresh feed every 30 seconds
    const interval = setInterval(fetchFeed, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="home-container">
      <header className="home-hero fade-in">
        <h1>SurplusServe</h1>
        <p>Connecting college hostel messes, campus canteens, and event organizers with verified NGOs for quick collection and redistribution of surplus food.</p>
        <Link to="/register" className="btn btn-primary" style={{ fontSize: '1.2rem', padding: '1rem 2rem' }}>Join the Movement</Link>
        
        <div className="home-stats">
          <div className="stat-card">
            <h3>500+</h3>
            <p>Meals Saved</p>
          </div>
          <div className="stat-card">
            <h3>50+</h3>
            <p>NGO Partners</p>
          </div>
          <div className="stat-card">
            <h3>20+</h3>
            <p>Campuses</p>
          </div>
        </div>
      </header>

      <section className="live-feed fade-in">
        <h2>Live Bulletin Feed</h2>
        {loading ? (
          <div className="feed-grid">
            {[1, 2, 3].map(i => <div key={i} className="card skeleton" style={{ height: '200px' }}></div>)}
          </div>
        ) : (
          <div className="feed-grid">
            {feed.length === 0 ? <p>No surplus food available at the moment.</p> : feed.map(item => (
              <div key={item._id} className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                  <h3>{item.foodName}</h3>
                  <span className="badge badge-green flash-beacon">Available</span>
                </div>
                <p><strong>Category:</strong> {item.category}</p>
                <p><strong>Quantity:</strong> {item.quantity} {item.unit}</p>
                <p><FaMapMarkerAlt /> {item.pickupLocation}</p>
                <p><FaClock /> Expiring: {formatDistanceToNow(new Date(item.expiryAt), { addSuffix: true })}</p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;
