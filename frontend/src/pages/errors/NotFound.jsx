import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FiAlertCircle, FiArrowLeft } from 'react-icons/fi';
import Button from '../../components/ui/Button';

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div style={{ height: 'calc(100vh - 100px)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: 'var(--space-4)' }}>
      <div style={{ fontSize: '72px', color: 'var(--color-border)', marginBottom: 'var(--space-4)', fontWeight: 'bold' }}>
        404
      </div>
      <h1 className="text-section font-bold mb-2">Page Not Found</h1>
      <p className="text-body text-secondary mb-6 max-w-sm">
        The page you are looking for doesn't exist or has been moved.
      </p>
      <Button icon={<FiArrowLeft />} onClick={() => navigate('/')}>
        Return Home
      </Button>
    </div>
  );
};

export default NotFound;
