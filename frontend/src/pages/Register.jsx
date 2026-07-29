import { useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    role: 'Food Provider',
    organization: '',
    address: ''
  });

  const { register, user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      navigate('/dashboard');
    }
  }, [user, navigate]);

  const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    const success = await register(formData);
    if (success) {
      navigate('/dashboard');
    }
  };

  return (
    <div className="card fade-in" style={{ maxWidth: '600px', margin: '4rem auto' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '1.5rem', color: 'var(--primary-color)' }}>Register</h2>
      <form onSubmit={onSubmit}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem' }}>Name</label>
            <input type="text" name="name" value={formData.name} onChange={onChange} required style={inputStyle} />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem' }}>Email</label>
            <input type="email" name="email" value={formData.email} onChange={onChange} required style={inputStyle} />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem' }}>Phone</label>
            <input type="text" name="phone" value={formData.phone} onChange={onChange} required style={inputStyle} />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem' }}>Password</label>
            <input type="password" name="password" value={formData.password} onChange={onChange} required style={inputStyle} />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem' }}>Role</label>
            <select name="role" value={formData.role} onChange={onChange} style={inputStyle}>
              <option value="Food Provider">Food Provider</option>
              <option value="NGO">NGO</option>
            </select>
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem' }}>Organization Name</label>
            <input type="text" name="organization" value={formData.organization} onChange={onChange} required style={inputStyle} />
          </div>
          <div style={{ gridColumn: '1 / -1' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem' }}>Address</label>
            <textarea name="address" value={formData.address} onChange={onChange} required style={{...inputStyle, height: '80px'}}></textarea>
          </div>
        </div>
        <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1.5rem' }}>Register</button>
      </form>
    </div>
  );
};

const inputStyle = {
  width: '100%', 
  padding: '0.8rem', 
  borderRadius: '4px', 
  border: '1px solid #ddd'
};

export default Register;
