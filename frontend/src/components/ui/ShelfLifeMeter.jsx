import React, { useEffect, useState } from 'react';

const ShelfLifeMeter = ({ percent, status }) => {
  const [animatedPercent, setAnimatedPercent] = useState(0);

  useEffect(() => {
    // Slight delay for animation effect
    const timer = setTimeout(() => {
      setAnimatedPercent(percent);
    }, 100);
    return () => clearTimeout(timer);
  }, [percent]);

  let barClass = 'shelf-meter__bar--fresh';
  if (percent < 25 || status === 'Expiring') barClass = 'shelf-meter__bar--expiring';
  else if (percent < 60 || status === 'Pickup Soon') barClass = 'shelf-meter__bar--soon';

  const isCritical = percent > 0 && percent < 10; // Flashing when < 10%

  return (
    <div style={{ width: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px', fontSize: '12px', fontWeight: 500 }}>
        <span style={{ color: 'var(--color-text-secondary)' }}>Shelf Life</span>
        <span className={isCritical ? 'animate-pulse' : ''} style={{ color: `var(--color-${barClass.split('--')[1]})` }}>
          {status} {percent > 0 && `(${percent}%)`}
        </span>
      </div>
      <div className="shelf-meter">
        <div 
          className={`shelf-meter__bar ${barClass}`} 
          style={{ width: `${animatedPercent}%` }}
        ></div>
      </div>
    </div>
  );
};

export default ShelfLifeMeter;
