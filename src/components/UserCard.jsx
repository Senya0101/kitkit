import React from 'react';
import { Star, MapPin, Mail } from 'lucide-react';
import { Card } from './Card';
import { Button } from './Button';

export const UserCard = ({
  user,              // объект пользователя
  isFavorite,        // в избранном ли
  onToggleFavorite,  // переключить избранное
  onOpen             // открыть модалку
}) => {
  return (
    // Используем UI Kit: Card + Button
    <Card className="user-card" onClick={() => onOpen(user)}>
      <div className="user-card-top">
        <img
          src={user.image}
          alt={user.fullName}
          className="user-avatar"
        />

        {/* stopPropagation, чтобы клик по звезде не открывал модалку */}
        <Button
          variant="outline"
          style={{ padding: '6px', border: 'none', background: 'transparent' }}
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(user.id);
          }}
        >
          <Star
            size={18}
            fill={isFavorite ? '#f5b301' : 'none'}
            color={isFavorite ? '#f5b301' : '#9ca3af'}
          />
        </Button>
      </div>

      <h3 className="user-name">{user.fullName}</h3>

      {/* Условный класс по полу */}
      <div className="user-meta">
        <span className={`gender-badge ${user.gender === 'male' ? 'male' : 'female'}`}>
          {user.gender === 'male' ? 'Мужчина' : 'Женщина'}
        </span>
        <span className="user-age">{user.age} лет</span>
      </div>

      <div className="user-info-row">
        <MapPin size={14} />
        <span>{user.country}, {user.city}</span>
      </div>

      <div className="user-info-row">
        <Mail size={14} />
        <span>{user.email}</span>
      </div>
    </Card>
  );
};