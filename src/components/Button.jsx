import React from 'react';

const base = {
  padding: '9px 16px',
  borderRadius: '8px',
  cursor: 'pointer',
  border: '1px solid transparent',
  fontSize: '14px',
  display: 'inline-flex',
  alignItems: 'center',
  gap: '6px',
  transition: '0.2s'
};

const variants = {
  primary: { backgroundColor: '#4f46e5', color: '#fff' },
  secondary: { backgroundColor: '#6b7280', color: '#fff' },
  danger: { backgroundColor: '#dc2626', color: '#fff' },
  outline: { backgroundColor: '#fff', color: '#374151', borderColor: '#d1d5db' }
};

export const Button = ({ children, variant = 'primary', onClick, disabled, type = 'button', className = '', style = {} }) => {
  return (
    <button
      type={type}
      className={className}
      style={{
        ...base,
        ...variants[variant],
        opacity: disabled ? 0.5 : 1,
        ...style
      }}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};