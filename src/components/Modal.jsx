import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { Button } from './Button';

export const Modal = ({
  isOpen,            // открыта ли модалка
  onClose,           // функция закрытия
  children,          // содержимое модалки
  maxWidth = '720px'
}) => {
  // Побочный эффект: обработка Escape и блокировка скролла
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      window.addEventListener('keydown', handleEsc);
      document.body.style.overflow = 'hidden'; // запрещаем прокрутку фона
    }

    // Cleanup: снимаем обработчик и возвращаем скролл
    return () => {
      window.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = 'auto';
    };
  }, [isOpen, onClose]); // эффект перезапускается при изменении isOpen/onClose

  // Ранний возврат: если закрыта, ничего не рендерим
  if (!isOpen) return null;

  return (
    <div
      onClick={onClose} // клик по оверлею закрывает модалку
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(15, 23, 42, 0.55)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '20px',
        zIndex: 100
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()} // клик внутри не всплывает к оверлею
        style={{
          background: '#fff',
          padding: '24px',
          borderRadius: '16px',
          width: '100%',
          maxWidth,
          position: 'relative'
        }}
      >
        {/* Кнопка закрытия из нашего UI Kit */}
        <Button
          variant="outline"
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '14px',
            right: '14px',
            padding: '6px',
            border: 'none',
            background: 'transparent'
          }}
        >
          <X size={18} />
        </Button>

        {children}
      </div>
    </div>
  );
};