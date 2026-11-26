import React, { useEffect } from 'react';

export const Modal = ({ isOpen, onClose, children }) => {
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    
    if (isOpen) {
      window.addEventListener('keydown', handleEsc);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      window.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = 'auto';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div 
      style={{ 
        position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, 
        background: 'rgba(0,0,0,0.5)', display: 'flex', 
        justifyContent: 'center', alignItems: 'center' 
      }}
    >
      <div style={{ background: '#fff', padding: '20px', borderRadius: '8px', minWidth: '300px' }}>
        {children}
        <div style={{ marginTop: '20px', textAlign: 'right' }}>
           <button onClick={onClose} style={{ padding: '8px 12px', cursor: 'pointer' }}>Закрыть</button>
        </div>
      </div>
    </div>
  );
};