import React from 'react';
import './AppButton.css';

export default function AppButton({
  variant = 'primary',
  size = 'md',
  icon: Icon = null,
  loading = false,
  disabled = false,
  children,
  onClick,
  type = 'button',
  className = '',
  ...props
}) {
  
  // Construct style classes dynamically using clean template strings
  const btnClassName = [
    'btn',
    `btn-tunzo-${variant}`,
    `btn-tunzo-${size}`,
    loading ? 'btn-tunzo-loading' : '',
    className
  ].filter(Boolean).join(' ');

  // Safeguard onClick callback during loading/disabled states
  const handleOnClick = (event) => {
    if (disabled || loading) {
      event.preventDefault();
      return;
    }
    if (onClick) {
      onClick(event);
    }
  };

  return (
    <button
      type={type}
      className={btnClassName}
      disabled={disabled || loading}
      onClick={handleOnClick}
      aria-busy={loading}
      {...props}
    >
      <span className="d-flex align-items-center justify-content-center gap-2">
        {/* Render Bootstrap spinner-border when loading is active */}
        {loading && (
          <span 
            className="spinner-border spinner-border-sm" 
            role="status" 
            aria-hidden="true"
          />
        )}
        
        {/* Render Icon element only if not currently loading */}
        {!loading && Icon && (
          <Icon className="btn-icon-el" />
        )}
        
        {/* Render children only for text-friendly variants */}
        {variant !== 'icon' && children && (
          <span className="btn-text">{children}</span>
        )}
      </span>
    </button>
  );
}
