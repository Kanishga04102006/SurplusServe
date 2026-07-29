import React from 'react';

const Spinner = ({ size = 'md', color = 'primary' }) => {
  let sizeClass = '';
  if (size === 'sm') sizeClass = 'spinner--sm';
  if (size === 'lg') sizeClass = 'spinner--lg';
  if (size === 'xl') sizeClass = 'spinner--xl';

  const colorClass = color === 'white' ? 'spinner--white' : '';

  return (
    <div className={`spinner ${sizeClass} ${colorClass}`}></div>
  );
};

export default Spinner;
