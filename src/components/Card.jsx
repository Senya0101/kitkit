import React from 'react';

export const Card = ({ header, children, footer }) => {
  return (
    <div style={{ border: '1px solid #ddd', borderRadius: '8px', margin: '10px 0', overflow: 'hidden' }}>
      {header && (
        <div style={{ padding: '15px', borderBottom: '1px solid #ddd', background: '#f8f9fa', fontWeight: 'bold' }}>
          {header}
        </div>
      )}
      
      <div style={{ padding: '15px' }}>{children}</div>
      
      {footer && (
        <div style={{ padding: '15px', borderTop: '1px solid #ddd', background: '#f8f9fa' }}>
          {footer}
        </div>
      )}
    </div>
  );
};