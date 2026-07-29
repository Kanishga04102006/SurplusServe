import { useContext } from 'react';
import AuthContext from '../context/AuthContext';
import AdminDashboard from '../components/dashboards/AdminDashboard';
import ProviderDashboard from '../components/dashboards/ProviderDashboard';
import NgoDashboard from '../components/dashboards/NgoDashboard';

const Dashboard = () => {
  const { user } = useContext(AuthContext);

  return (
    <div className="fade-in" style={{ padding: '2rem 0' }}>
      <h1 style={{ marginBottom: '2rem', color: 'var(--dark-color)' }}>Welcome, {user.name}</h1>
      
      {user.role === 'Admin' && <AdminDashboard />}
      {user.role === 'Food Provider' && <ProviderDashboard />}
      {user.role === 'NGO' && <NgoDashboard />}
    </div>
  );
};

export default Dashboard;
