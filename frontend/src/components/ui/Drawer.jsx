import React, { useEffect } from 'react';
import { FiX } from 'react-icons/fi';

const Drawer = ({ isOpen, onClose, title, children, footer, width = '420px' }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleOverlayClick = (e) => {
    if (e.target.classList.contains('drawer-overlay')) {
      onClose();
    }
  };

  return (
    <div className="drawer-overlay" onClick={handleOverlayClick}>
      <div className="drawer" style={{ width }}>
        <div className="drawer__header">
          <h3 className="modal__title">{title}</h3>
          <button className="modal__close" onClick={onClose} aria-label="Close drawer">
            <FiX size={20} />
          </button>
        </div>
        
        <div className="drawer__body scroll-y">
          {children}
        </div>
        
        {footer && (
          <div className="drawer__footer">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
};

export default Drawer;
