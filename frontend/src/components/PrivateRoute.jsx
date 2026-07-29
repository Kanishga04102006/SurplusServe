import { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';

const PrivateRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext);

  if (loading) {
    return <div className="skeleton" style={{ height: '100vh', width: '100vw' }}></div>;
  }

  return user ? children : <Navigate to="/login" />;
};

export default PrivateRoute;
