import React, { forwardRef, useState } from 'react';
import { FiAlertCircle, FiEye, FiEyeOff } from 'react-icons/fi';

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
  const [showPassword, setShowPassword] = useState(false);
  const inputId = id || `input-${Math.random().toString(36).substring(2, 9)}`;
  const hasError = !!error;
  const isPassword = type === 'password';

  // For password fields we control the actual input type internally
  const resolvedType = isPassword ? (showPassword ? 'text' : 'password') : type;
  
  const groupClass = floating ? 'form-group form-group--floating' : 'form-group';
  const controlClass = `form-control ${hasError ? 'form-control--error' : ''} ${className}`;

  const paddingLeft  = icon ? '36px' : undefined;
  const paddingRight = isPassword ? '40px' : undefined;

  return (
    <div className={groupClass}>
      <div style={{ position: 'relative' }}>
        {/* Leading icon */}
        {icon && (
          <div style={{
            position: 'absolute',
            left: '12px',
            top: '50%',
            transform: 'translateY(-50%)',
            color: 'var(--color-text-muted)',
            pointerEvents: 'none',
            zIndex: 1
          }}>
            {icon}
          </div>
        )}
        
        {type === 'textarea' ? (
          <textarea
            id={inputId}
            ref={ref}
            className={controlClass}
            placeholder={floating ? ' ' : props.placeholder}
            style={{ paddingLeft, paddingRight }}
            {...props}
          />
        ) : (
          <input
            id={inputId}
            type={resolvedType}
            ref={ref}
            className={controlClass}
            placeholder={floating ? ' ' : props.placeholder}
            style={{ paddingLeft, paddingRight }}
            {...props}
          />
        )}
        
        {label && (
          <label
            htmlFor={inputId}
            className="form-label"
            style={icon ? { left: '32px' } : {}}
          >
            {label}
          </label>
        )}

        {/* Password visibility toggle — built into Input itself */}
        {isPassword && (
          <button
            type="button"
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            tabIndex={-1}
            onClick={() => setShowPassword(v => !v)}
            style={{
              position: 'absolute',
              right: '10px',
              top: '50%',
              transform: 'translateY(-50%)',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: 'var(--color-text-muted)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '4px',
              borderRadius: 'var(--radius-sm)',
              transition: 'color var(--transition-fast)',
            }}
            onMouseEnter={e => e.currentTarget.style.color = 'var(--color-text-primary)'}
            onMouseLeave={e => e.currentTarget.style.color = 'var(--color-text-muted)'}
          >
            {showPassword ? <FiEyeOff size={16} /> : <FiEye size={16} />}
          </button>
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
