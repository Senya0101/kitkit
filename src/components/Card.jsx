import React from 'react';

export const Card = ({
  header,            // необязательная шапка
  children,          // основное содержимое
  footer,            // необязательный подвал
  className = '',
  onClick,           // клик по всей карточке
  style = {}
}) => {
  return (
    <div
      className={className}
      onClick={onClick}
      style={{
        border: '1px solid #e5e7eb',
        borderRadius: '12px',
        margin: '0',
        overflow: 'hidden',
        background: '#fff',
        ...style
      }}
    >
      {/* Условный рендер: шапка только если передана */}
      {header && (
        <div
          style={{
            padding: '15px',
            borderBottom: '1px solid #e5e7eb',
            background: '#f8f9fa',
            fontWeight: 'bold'
          }}
        >
          {header}
        </div>
      )}

      {/* Композиция: внутрь можно положить любые компоненты */}
      <div style={{ padding: '16px' }}>{children}</div>

      {/* Условный рендер: подвал только если передан */}
      {footer && (
        <div
          style={{
            padding: '15px',
            borderTop: '1px solid #e5e7eb',
            background: '#f8f9fa'
          }}
        >
          {footer}
        </div>
      )}
    </div>
  );
};