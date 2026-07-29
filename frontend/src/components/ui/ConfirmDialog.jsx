import React from 'react';
import Modal from './Modal';
import Button from './Button';
import { FiAlertTriangle } from 'react-icons/fi';

const ConfirmDialog = ({ 
  isOpen, 
  onClose, 
  onConfirm, 
  title = 'Confirm Action', 
  message = 'Are you sure you want to proceed?', 
  confirmText = 'Confirm', 
  cancelText = 'Cancel',
  isDestructive = true,
  isLoading = false
}) => {
  const footer = (
    <>
      <Button variant="ghost" onClick={onClose} disabled={isLoading}>
        {cancelText}
      </Button>
      <Button 
        variant={isDestructive ? 'danger' : 'primary'} 
        onClick={onConfirm} 
        isLoading={isLoading}
      >
        {confirmText}
      </Button>
    </>
  );

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title} footer={footer} maxWidth="400px">
      <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
        {isDestructive && (
          <div style={{ color: 'var(--color-danger)', marginTop: '2px' }}>
            <FiAlertTriangle size={24} />
          </div>
        )}
        <div>
          <p style={{ margin: 0, color: 'var(--color-text-secondary)', lineHeight: 1.5 }}>
            {message}
          </p>
        </div>
      </div>
    </Modal>
  );
};

export default ConfirmDialog;
