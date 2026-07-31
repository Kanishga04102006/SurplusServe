import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Context
import { AuthProvider } from './context/AuthContext';

// Layout & Route Guards
import AppLayout from './components/layouts/AppLayout';
import RoleRoute, { PublicRoute } from './components/RoleRoute/RoleRoute';
import Spinner from './components/ui/Spinner';

// Lazy-loaded Pages
const Home           = lazy(() => import('./pages/Home/Home'));
const Login          = lazy(() => import('./pages/Auth/Login'));
const Register       = lazy(() => import('./pages/Auth/Register'));

// Dashboards (role-specific)
const AdminDashboard    = lazy(() => import('./components/dashboards/AdminDashboard/AdminDashboard'));
const ProviderDashboard = lazy(() => import('./components/dashboards/ProviderDashboard/ProviderDashboard'));
const NgoDashboard      = lazy(() => import('./components/dashboards/NgoDashboard/NgoDashboard'));

// Admin Pages
const UsersPage       = lazy(() => import('./pages/Admin/UsersPage'));
const ActivityLogsPage = lazy(() => import('./pages/Admin/ActivityLogsPage'));

// Core Feature Pages
const DonationBoard  = lazy(() => import('./pages/Board/DonationBoard'));
const MapView        = lazy(() => import('./pages/Map/MapView'));
const FoodDetail     = lazy(() => import('./pages/FoodDetail/FoodDetail'));
const ReportsPage    = lazy(() => import('./pages/Reports/ReportsPage'));

// Error Pages
const NotFound  = lazy(() => import('./pages/errors/NotFound'));
const Forbidden = lazy(() => import('./pages/errors/Forbidden'));

// Additional pages
const Settings        = lazy(() => import('./pages/Settings/Settings'));
const DonationHistory = lazy(() => import('./pages/History/DonationHistory'));
const Network         = lazy(() => import('./pages/Network/Network'));

const SuspenseFallback = () => (
  <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', width: '100%' }}>
    <Spinner size="xl" />
  </div>
);

function App() {
  return (
    <AuthProvider>
      <Router>
        <Suspense fallback={<SuspenseFallback />}>
          <Routes>
            {/* ─── Public-only routes (redirect to dashboard if already logged in) ─── */}
            <Route path="/login" element={
              <PublicRoute><Login /></PublicRoute>
            } />
            <Route path="/register" element={
              <PublicRoute><Register /></PublicRoute>
            } />

            {/* ─── Error pages (always accessible) ─── */}
            <Route path="/forbidden" element={<Forbidden />} />

            {/* ─── App shell routes (all share AppLayout with Sidebar + TopBar) ─── */}
            <Route element={<AppLayout />}>
              {/* Public page inside layout */}
              <Route path="/" element={<Home />} />
              <Route path="/food/:id" element={<FoodDetail />} />

              {/* ── Admin-only routes ── */}
              <Route path="/admin" element={
                <RoleRoute allowedRoles={['Admin']}>
                  <AdminDashboard />
                </RoleRoute>
              } />
              <Route path="/admin/users" element={
                <RoleRoute allowedRoles={['Admin']}>
                  <UsersPage />
                </RoleRoute>
              } />
              <Route path="/admin/logs" element={
                <RoleRoute allowedRoles={['Admin']}>
                  <ActivityLogsPage />
                </RoleRoute>
              } />
              <Route path="/reports" element={
                <RoleRoute allowedRoles={['Admin']}>
                  <ReportsPage />
                </RoleRoute>
              } />

              {/* ── Food Provider dashboard ── */}
              <Route path="/provider" element={
                <RoleRoute allowedRoles={['Food Provider']}>
                  <ProviderDashboard />
                </RoleRoute>
              } />

              {/* ── NGO dashboard ── */}
              <Route path="/ngo" element={
                <RoleRoute allowedRoles={['NGO']}>
                  <NgoDashboard />
                </RoleRoute>
              } />

              {/* ── Shared routes (Provider + NGO can both access) ── */}
              <Route path="/board" element={
                <RoleRoute allowedRoles={['Food Provider', 'NGO']}>
                  <DonationBoard />
                </RoleRoute>
              } />
              <Route path="/map" element={
                <RoleRoute allowedRoles={['Food Provider', 'NGO']}>
                  <MapView />
                </RoleRoute>
              } />

              {/* ── Settings (all authenticated users) ── */}
              <Route path="/settings" element={
                <RoleRoute>
                  <Settings />
                </RoleRoute>
              } />

              {/* ── History (Provider + NGO + Admin) ── */}
              <Route path="/history" element={
                <RoleRoute allowedRoles={['Food Provider', 'NGO', 'Admin']}>
                  <DonationHistory />
                </RoleRoute>
              } />

              {/* ── Network Directory (Admin only) ── */}
              <Route path="/network" element={
                <RoleRoute allowedRoles={['Admin']}>
                  <Network />
                </RoleRoute>
              } />

              {/* ── Catch-all 404 inside layout ── */}
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </Suspense>

        <ToastContainer
          position="bottom-right"
          autoClose={4000}
          hideProgressBar={false}
          newestOnTop
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="colored"
          limit={3}
        />
      </Router>
    </AuthProvider>
  );
}

export default App;
