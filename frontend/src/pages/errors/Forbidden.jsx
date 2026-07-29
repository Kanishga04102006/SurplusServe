import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FiLock, FiArrowLeft } from 'react-icons/fi';
import Button from '../../components/ui/Button';

const Forbidden = () => {
  const navigate = useNavigate();

  return (
    <div style={{ height: 'calc(100vh - 100px)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: 'var(--space-4)' }}>
      <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'var(--color-surface-2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-danger)', marginBottom: 'var(--space-4)' }}>
        <FiLock size={40} />
      </div>
      <h1 className="text-section font-bold mb-2">Access Denied</h1>
      <p className="text-body text-secondary mb-6 max-w-sm">
        You don't have the necessary permissions to access this page. Please contact an administrator if you believe this is a mistake.
      </p>
      <div style={{ display: 'flex', gap: '12px' }}>
        <Button variant="secondary" onClick={() => navigate(-1)} icon={<FiArrowLeft />}>
          Go Back
        </Button>
        <Button onClick={() => navigate('/')}>
          Return Home
        </Button>
      </div>
    </div>
  );
};

export default Forbidden;
