import React from 'react';

const Skeleton = ({ type = 'text', count = 1, className = '', style = {} }) => {
  const elements = [];
  
  for (let i = 0; i < count; i++) {
    elements.push(
      <div 
        key={i} 
        className={`skeleton skeleton-${type} ${className}`} 
        style={style}
      ></div>
    );
  }

  return <>{elements}</>;
};

export default Skeleton;
