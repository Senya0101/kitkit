import React from 'react';

const styles = {
  base: { padding: '10px 15px', border: 'none', borderRadius: '5px', cursor: 'pointer', transition: '0.2s' },
  primary: { backgroundColor: '#007bff', color: '#fff' },
  secondary: { backgroundColor: '#6c757d', color: '#fff' },
  danger: { backgroundColor: '#dc3545', color: '#fff' },
};

export const Button = ({ children, variant = 'primary', onClick, disabled, type = 'button' }) => {
  const buttonStyle = {
    ...styles.base,
    ...styles[variant],
    opacity: disabled ? 0.5 : 1
  };

  return (
    <button type={type} style={buttonStyle} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  );
};