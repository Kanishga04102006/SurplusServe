import { useState, useEffect } from 'react';
import api from '../../services/api';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, Legend } from 'recharts';
import { FaUsers, FaUtensils, FaCheckCircle, FaExclamationTriangle } from 'react-icons/fa';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await api.get('/admin/stats');
        setStats(res.data.data);
      } catch (error) {
        console.error('Error fetching admin stats', error);
      }
      setLoading(false);
    };

    fetchStats();
  }, []);

  if (loading) return <div className="skeleton" style={{ height: '300px' }}></div>;
  if (!stats) return <p>Failed to load statistics.</p>;

  const pieData = [
    { name: 'Available', value: stats.availableFoodCount },
    { name: 'Delivered', value: stats.completedDeliveriesCount },
    { name: 'Expired', value: stats.expiredFoodCount }
  ];

  const COLORS = ['#27ae60', '#f2994a', '#eb5757'];

  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <FaUsers size={40} color="var(--primary-color)" />
          <div>
            <h3>{stats.usersCount}</h3>
            <p>Total Users</p>
          </div>
        </div>
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <FaUtensils size={40} color="var(--secondary-color)" />
          <div>
            <h3>{stats.providersCount}</h3>
            <p>Food Providers</p>
          </div>
        </div>
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <FaCheckCircle size={40} color="var(--primary-hover)" />
          <div>
            <h3>{stats.ngosCount}</h3>
            <p>NGOs</p>
          </div>
        </div>
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <FaExclamationTriangle size={40} color="var(--danger-color)" />
          <div>
            <h3>{stats.expiredFoodCount}</h3>
            <p>Expired Donations</p>
          </div>
        </div>
      </div>

      <div className="card">
        <h2>Donation Status Distribution</h2>
        <div style={{ height: '300px', marginTop: '1rem' }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                labelLine={false}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <RechartsTooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
