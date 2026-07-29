import React from 'react';
import { FiInbox } from 'react-icons/fi';

const EmptyState = ({ 
  icon = <FiInbox />, 
  title = 'No items found', 
  description = 'There is no data to display here at the moment.',
  action 
}) => {
  return (
    <div className="empty-state animate-fade-in">
      <div className="empty-state__icon">
        {icon}
      </div>
      <h3 className="empty-state__title">{title}</h3>
      <p className="empty-state__description">{description}</p>
      {action && (
        <div style={{ marginTop: '16px' }}>
          {action}
        </div>
      )}
    </div>
  );
};

export default EmptyState;
