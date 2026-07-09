import React from 'react';
import './GlassCard.css';

export default function GlassCard({
  children,
  className = '',
  hover = false,
  padding = 'p-4',
  rounded = 'rounded-3',
  shadow = 'shadow',
  glass = true,
  onClick,
  ...props
}) {
  
  // Verify if click events are bound
  const isClickable = typeof onClick === 'function';

  // Construct class strings dynamically mapping Bootstrap utilities
  const cardClassName = [
    'glass-card',
    glass ? 'glass-card-glass' : 'glass-card-flat',
    typeof padding === 'string' ? padding : '',
    typeof rounded === 'string' ? rounded : (rounded ? 'rounded-3' : ''),
    typeof shadow === 'string' ? shadow : (shadow ? 'shadow' : ''),
    hover ? 'glass-card-hover' : '',
    isClickable ? 'glass-card-clickable' : '',
    className
  ].filter(Boolean).join(' ');

  // Keyboard accessibility handler for focusable cards
  const handleKeyDown = (event) => {
    if (isClickable && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      onClick(event);
    }
  };

  return (
    <div
      className={cardClassName}
      onClick={onClick}
      role={isClickable ? 'button' : undefined}
      tabIndex={isClickable ? 0 : undefined}
      onKeyDown={isClickable ? handleKeyDown : undefined}
      {...props}
    >
      {children}
    </div>
  );
}
