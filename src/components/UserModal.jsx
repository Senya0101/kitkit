import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Calendar, Star, Edit2, Check } from 'lucide-react';
import { Modal } from './Modal';
import { Button } from './Button';

export const UserModal = ({
  user,              // выбранный пользователь
  isOpen,
  isFavorite,
  onClose,
  onToggleFavorite,
  onUpdate           // обновить пользователя в App
}) => {
  // Локальное состояние режима редактирования
  const [isEditing, setIsEditing] = useState(false);

  // Локальное состояние формы (контролируемые инпуты)
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: ''
  });

  // При смене пользователя заполняем форму его данными и выключаем редактирование
  useEffect(() => {
    if (user) {
      setForm({
        fullName: user.fullName,
        email: user.email,
        phone: user.phone,
        address: user.address
      });
      setIsEditing(false);
    }
  }, [user]);

  if (!user) return null;

  // Сохранение: передаём наверх новый объект (иммутабельность)
  const handleSave = () => {
    onUpdate({ ...user, ...form });
    setIsEditing(false);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="modal-body">
        <div>
          <img
            src={user.image}
            alt={user.fullName}
            className="modal-avatar"
          />
        </div>

        <div className="modal-right">
          {/* Условный рендер: форма или просмотр */}
          {isEditing ? (
            <div className="edit-form">
              <input
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                placeholder="Имя"
              />
              <input
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="Email"
              />
              <input
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="Телефон"
              />
              <input
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                placeholder="Адрес"
              />
            </div>
          ) : (
            <>
              <h2>{user.fullName}</h2>

              <div className="user-meta modal-meta">
                <span className={`gender-badge ${user.gender === 'male' ? 'male' : 'female'}`}>
                  {user.gender === 'male' ? 'Мужчина' : 'Женщина'}
                </span>
                <span>{user.age} лет</span>
              </div>

              <div className="modal-info-list">
                <div className="modal-info-item">
                  <Mail size={16} />
                  <span>{user.email}</span>
                </div>
                <div className="modal-info-item">
                  <Phone size={16} />
                  <span>{user.phone}</span>
                </div>
                <div className="modal-info-item">
                  <MapPin size={16} />
                  <span>{user.address}</span>
                </div>
                <div className="modal-info-item">
                  <Calendar size={16} />
                  <span>Регистрация: {user.birthDate}</span>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      <div className="modal-footer">
        <Button variant="outline" onClick={() => onToggleFavorite(user.id)}>
          <Star
            size={16}
            fill={isFavorite ? '#f5b301' : 'none'}
            color={isFavorite ? '#f5b301' : '#4b5563'}
          />
          {isFavorite ? 'В избранном' : 'Добавить в избранное'}
        </Button>

        <div className="modal-footer-right">
          {isEditing ? (
            <Button onClick={handleSave}>
              <Check size={16} /> Сохранить
            </Button>
          ) : (
            <Button variant="outline" onClick={() => setIsEditing(true)}>
              <Edit2 size={16} /> Редактировать
            </Button>
          )}

          <Button onClick={onClose}>Закрыть</Button>
        </div>
      </div>
    </Modal>
  );
};