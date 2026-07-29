import React from 'react';

const Badge = ({ children, variant = 'neutral', dot = false, className = '' }) => {
  // variants: success, warning, danger, info, neutral
  // status variants: available, reserved, pickedup, delivered, expired, cancelled
  
  const baseClass = 'badge';
  const variantClass = `badge-${variant.toLowerCase().replace(' ', '')}`;
  const dotClass = dot ? 'badge--dot' : '';
  
  const classes = [baseClass, variantClass, dotClass, className].filter(Boolean).join(' ');

  return (
    <span className={classes}>
      {children}
    </span>
  );
};

export default Badge;
