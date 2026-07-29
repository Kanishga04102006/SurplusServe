import React from 'react';

const Avatar = ({ name, src, size = 'md', className = '' }) => {
  const sizeClass = `avatar--${size}`;
  const initials = name ? name.charAt(0).toUpperCase() : '?';

  if (src) {
    return (
      <img 
        src={src} 
        alt={name || 'Avatar'} 
        className={`avatar ${sizeClass} ${className}`} 
        style={{ objectFit: 'cover' }}
      />
    );
  }

  return (
    <div className={`avatar ${sizeClass} ${className}`}>
      {initials}
    </div>
  );
};

export default Avatar;
