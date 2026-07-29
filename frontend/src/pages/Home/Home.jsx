import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiArrowRight, FiCheckCircle, FiHeart, FiGlobe, FiClock } from 'react-icons/fi';
import Button from '../../components/ui/Button';
import Accordion from '../../components/ui/Accordion';
import api from '../../services/api';
import './Home.css';

// Reusable Counter Component
const AnimatedCounter = ({ end, duration = 2000, suffix = '' }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      // easeOutQuart
      const easeProgress = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(easeProgress * end));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [end, duration]);

  return <span>{count}{suffix}</span>;
};

const Home = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState({ meals: 15420, co2: 3850, ngos: 45, campuses: 12 });
  const [liveDonations, setLiveDonations] = useState([]);

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        const res = await api.get('/food?limit=4&status=Available');
        setLiveDonations(res.data.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchHomeData();
  }, []);

  const faqs = [
    { title: 'How do I register as a Food Provider?', content: 'Click on "Get Started" and select "Food Provider" during registration. You will need to provide your institution details.' },
    { title: 'Is there any cost for NGOs?', content: 'No, SurplusServe is completely free for verified NGOs to join and claim surplus food.' },
    { title: 'Who handles the transportation?', content: 'Currently, the NGOs are responsible for picking up the food from the specified location.' },
  ];

  return (
    <div className="home">
      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero__content animate-slide-up">
          <div className="hero__badge">SIH 2024 Finalist Project</div>
          <h1 className="hero__title">
            Turn surplus into <span className="text-accent">smiles</span>, not waste.
          </h1>
          <p className="hero__subtitle">
            Connecting campus messes, canteens, and events with verified NGOs for real-time surplus food redistribution.
          </p>
          <div className="hero__actions">
            <Button size="xl" onClick={() => navigate('/register')} icon={<FiArrowRight />} iconPosition="right">
              Join the Network
            </Button>
            <Button size="xl" variant="secondary" onClick={() => document.getElementById('how-it-works').scrollIntoView({ behavior: 'smooth' })}>
              See How It Works
            </Button>
          </div>
        </div>
        <div className="hero__visual animate-fade-in stagger-3">
          <div className="hero__card hero__card--1">
            <div className="hero__card-icon"><FiCheckCircle /></div>
            <div>
              <strong>150+ Meals Saved Today</strong>
              <div className="text-meta text-muted">From 3 campuses</div>
            </div>
          </div>
          <div className="hero__card hero__card--2">
            <div className="hero__card-icon" style={{ color: 'var(--color-accent)' }}><FiClock /></div>
            <div>
              <strong>Real-time Matching</strong>
              <div className="text-meta text-muted">Avg pickup time: 45m</div>
            </div>
          </div>
        </div>
      </section>

      {/* IMPACT METRICS */}
      <section className="impact container">
        <div className="impact__grid">
          <div className="impact__item animate-fade-in stagger-1">
            <div className="impact__icon"><FiHeart /></div>
            <div className="impact__number"><AnimatedCounter end={stats.meals} suffix="+" /></div>
            <div className="impact__label">Meals Redistributed</div>
          </div>
          <div className="impact__item animate-fade-in stagger-2">
            <div className="impact__icon"><FiGlobe /></div>
            <div className="impact__number"><AnimatedCounter end={stats.co2} suffix=" kg" /></div>
            <div className="impact__label">CO₂ Offset</div>
          </div>
          <div className="impact__item animate-fade-in stagger-3">
            <div className="impact__icon"><FiCheckCircle /></div>
            <div className="impact__number"><AnimatedCounter end={stats.ngos} /></div>
            <div className="impact__label">Verified NGOs</div>
          </div>
          <div className="impact__item animate-fade-in stagger-4">
            <div className="impact__icon"><FiClock /></div>
            <div className="impact__number"><AnimatedCounter end={stats.campuses} /></div>
            <div className="impact__label">Active Campuses</div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="hiw">
        <div className="container">
          <div className="section-header" style={{ justifyContent: 'center', textAlign: 'center', flexDirection: 'column' }}>
            <h2 className="section-header__title">How SurplusServe Works</h2>
            <p className="section-header__subtitle">A streamlined process to ensure zero food waste</p>
          </div>
          
          <div className="hiw__grid">
            <div className="hiw__step card card--lift">
              <div className="hiw__number">1</div>
              <h3 className="hiw__title">List Surplus</h3>
              <p className="hiw__desc">Food providers log excess food with quantity and shelf-life details.</p>
            </div>
            <div className="hiw__step card card--lift">
              <div className="hiw__number">2</div>
              <h3 className="hiw__title">Instant Alert</h3>
              <p className="hiw__desc">Nearby verified NGOs receive real-time notifications via dashboard.</p>
            </div>
            <div className="hiw__step card card--lift">
              <div className="hiw__number">3</div>
              <h3 className="hiw__title">Claim & Pickup</h3>
              <p className="hiw__desc">NGO claims the food, provider approves, and pickup is completed.</p>
            </div>
          </div>
        </div>
      </section>

      {/* LIVE DONATIONS (PREVIEW) */}
      <section className="live-donations container" style={{ padding: 'var(--space-8) var(--space-4)' }}>
        <div className="section-header">
          <div>
            <h2 className="section-header__title">Live Donations</h2>
            <p className="section-header__subtitle">Recently added surplus food waiting for pickup</p>
          </div>
          <Button variant="ghost" onClick={() => navigate('/board')}>View All <FiArrowRight /></Button>
        </div>

        <div className="grid-4">
          {liveDonations.map(donation => (
            <div key={donation._id} className="card card--lift card--clickable" onClick={() => navigate(`/food/${donation._id}`)}>
              <div style={{ height: '140px', background: 'var(--color-surface-2)', borderRadius: 'var(--radius-sm)', marginBottom: 'var(--space-2)', overflow: 'hidden' }}>
                {donation.foodImage ? (
                  <img src={donation.foodImage} alt={donation.foodName} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-text-muted)' }}>No Image</div>
                )}
              </div>
              <div className="text-label" style={{ fontWeight: 600 }}>{donation.foodName}</div>
              <div className="text-meta text-muted" style={{ marginBottom: '8px' }}>
                {donation.quantity} {donation.unit} • {donation.providerId?.organization}
              </div>
            </div>
          ))}
          {liveDonations.length === 0 && (
            <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: 'var(--space-4)', color: 'var(--color-text-muted)' }}>
              No live donations at the moment.
            </div>
          )}
        </div>
      </section>

      {/* FAQ */}
      <section className="faq bg-surface-2" style={{ padding: 'var(--space-8) 0' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <div className="section-header" style={{ justifyContent: 'center', textAlign: 'center' }}>
            <h2 className="section-header__title">Frequently Asked Questions</h2>
          </div>
          <div className="card" style={{ padding: 0 }}>
            <Accordion items={faqs} />
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container">
          <div className="footer__grid">
            <div className="footer__brand">
              <div className="sidebar__logo-text" style={{ fontSize: '1.5rem', marginBottom: '8px' }}>SurplusServe</div>
              <p className="text-muted text-label">Minimizing food waste, maximizing impact.</p>
              <div style={{ marginTop: '16px' }} className="badge badge-info">SIH 2024 #SIH25014</div>
            </div>
            <div className="footer__links">
              <h4>Platform</h4>
              <LinkItem to="/board">Live Board</LinkItem>
              <LinkItem to="/map">Map View</LinkItem>
              <LinkItem to="/register">Register NGO</LinkItem>
            </div>
            <div className="footer__links">
              <h4>Legal</h4>
              <LinkItem to="#">Privacy Policy</LinkItem>
              <LinkItem to="#">Terms of Service</LinkItem>
              <LinkItem to="#">Food Safety Guidelines</LinkItem>
            </div>
          </div>
          <div className="divider"></div>
          <div className="footer__bottom">
            <span className="text-meta text-muted">© {new Date().getFullYear()} SurplusServe. All rights reserved.</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

const LinkItem = ({ to, children }) => (
  <a href={to} className="footer__link text-label text-secondary">{children}</a>
);

export default Home;
