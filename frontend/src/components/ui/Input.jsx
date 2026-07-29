import React, { forwardRef } from 'react';
import { FiAlertCircle } from 'react-icons/fi';

const Input = forwardRef(({ 
  label, 
  id, 
  error, 
  hint, 
  floating = true, 
  className = '', 
  type = 'text',
  icon,
  ...props 
}, ref) => {
  const inputId = id || `input-${Math.random().toString(36).substring(2, 9)}`;
  const hasError = !!error;
  
  const groupClass = floating ? 'form-group form-group--floating' : 'form-group';
  const controlClass = `form-control ${hasError ? 'form-control--error' : ''} ${className}`;

  return (
    <div className={groupClass}>
      <div style={{ position: 'relative' }}>
        {icon && (
          <div style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)' }}>
            {icon}
          </div>
        )}
        
        {type === 'textarea' ? (
          <textarea
            id={inputId}
            ref={ref}
            className={controlClass}
            placeholder={floating ? ' ' : props.placeholder}
            style={icon ? { paddingLeft: '36px' } : {}}
            {...props}
          />
        ) : (
          <input
            id={inputId}
            type={type}
            ref={ref}
            className={controlClass}
            placeholder={floating ? ' ' : props.placeholder}
            style={icon ? { paddingLeft: '36px' } : {}}
            {...props}
          />
        )}
        
        {label && (
          <label htmlFor={inputId} className="form-label" style={icon ? { left: '32px' } : {}}>
            {label}
          </label>
        )}
      </div>
      
      {hint && !hasError && <div className="form-hint">{hint}</div>}
      
      {hasError && (
        <div className="form-error animate-slide-up">
          <FiAlertCircle size={14} />
          {error}
        </div>
      )}
    </div>
  );
});

Input.displayName = 'Input';

export default Input;
