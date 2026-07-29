import { createContext, useState, useEffect, useContext } from 'react';
import api from '../services/api';
import { toast } from 'react-toastify';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

// Helper: redirect path based on user role
export const getDashboardPath = (role) => {
  switch (role) {
    case 'Admin':         return '/admin';
    case 'Food Provider': return '/provider';
    case 'NGO':           return '/ngo';
    default:              return '/';
  }
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // On app boot, restore session from token
  useEffect(() => {
    const loadUser = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        setLoading(false);
        return;
      }
      try {
        const res = await api.get('/auth/me');
        setUser(res.data.data); // sendSuccess wraps in data key
      } catch {
        localStorage.removeItem('token');
        setUser(null);
      }
      setLoading(false);
    };
    loadUser();
  }, []);

  // Returns the user object on success, null on failure
  const login = async (email, password) => {
    try {
      const res = await api.post('/auth/login', { email, password });
      // Backend sendSuccess wraps payload: { success, data: { token, user } }
      const { token, user: loggedInUser } = res.data.data;
      localStorage.setItem('token', token);
      setUser(loggedInUser);
      toast.success(`Welcome back, ${loggedInUser.name}!`);
      return loggedInUser;
    } catch (error) {
      const errData = error.response?.data;
      toast.error(errData?.error || 'Login failed. Please check your credentials.');
      return null;
    }
  };

  // Returns the user object on success, null on failure
  const register = async (userData) => {
    try {
      const res = await api.post('/auth/register', userData);
      // Backend sendSuccess wraps payload: { success, data: { token, user } }
      const { token, user: newUser } = res.data.data;
      localStorage.setItem('token', token);
      setUser(newUser);
      toast.success(`Account created! Welcome, ${newUser.name}!`);
      return newUser;
    } catch (error) {
      const errData = error.response?.data;
      if (errData?.errors) {
        errData.errors.forEach(e => toast.error(e.msg));
      } else {
        toast.error(errData?.error || 'Registration failed. Please try again.');
      }
      return null;
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
    toast.info('You have been logged out.');
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, getDashboardPath }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
