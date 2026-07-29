import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth, getDashboardPath } from '../../context/AuthContext';
import Spinner from '../ui/Spinner';

/**
 * RoleRoute — protects routes that require authentication and specific roles.
 * - If still loading auth state: shows spinner
 * - If NOT logged in: redirects to /login (preserves intended destination)
 * - If logged in but WRONG role: redirects to /forbidden
 * - If logged in and correct role: renders children
 *
 * allowedRoles: string[] — list of roles that can access this route.
 *   Leave empty / undefined to allow any logged-in user.
 */
const RoleRoute = ({ children, allowedRoles }) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <Spinner size="xl" />
      </div>
    );
  }

  // Not authenticated at all → send to login
  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Wrong role → send to forbidden
  if (allowedRoles && allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
    return <Navigate to="/forbidden" replace />;
  }

  return children;
};

/**
 * PublicRoute — for pages that should ONLY be accessible when NOT logged in.
 * Example: /login, /register
 * - If already logged in: redirect to the user's dashboard
 * - Otherwise: render the page
 */
export const PublicRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <Spinner size="xl" />
      </div>
    );
  }

  if (user) {
    // Already logged in, send them to their dashboard
    return <Navigate to={getDashboardPath(user.role)} replace />;
  }

  return children;
};

export default RoleRoute;
