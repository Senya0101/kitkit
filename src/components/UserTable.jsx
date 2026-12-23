import React from 'react';
import { Star } from 'lucide-react';
import { Button } from './Button';

export const UserTable = ({
  users,             // массив пользователей текущей страницы
  favorites,         // массив id избранных
  onToggleFavorite,
  onOpen
}) => {
  return (
    <div className="table-wrapper">
      <table className="user-table">
        <thead>
          <tr>
            <th></th>
            <th>Пользователь</th>
            <th>Пол</th>
            <th>Возраст</th>
            <th>Страна / Город</th>
            <th>Email</th>
            <th>Телефон</th>
          </tr>
        </thead>

        <tbody>
          {/* Рендер списка: key должен быть уникальным и стабильным */}
          {users.map((user) => {
            const isFav = favorites.includes(user.id);

            return (
              <tr key={user.id} onClick={() => onOpen(user)}>
                <td>
                  {/* Снова stopPropagation, чтобы не открывать модалку */}
                  <Button
                    variant="outline"
                    style={{ padding: '4px', border: 'none', background: 'transparent' }}
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleFavorite(user.id);
                    }}
                  >
                    <Star
                      size={16}
                      fill={isFav ? '#f5b301' : 'none'}
                      color={isFav ? '#f5b301' : '#9ca3af'}
                    />
                  </Button>
                </td>

                <td>
                  <div className="table-user-cell">
                    <img
                      src={user.image}
                      alt={user.fullName}
                      className="table-avatar"
                    />
                    <span>{user.fullName}</span>
                  </div>
                </td>

                <td>{user.gender === 'male' ? 'Мужчина' : 'Женщина'}</td>
                <td>{user.age}</td>
                <td>{user.country}, {user.city}</td>
                <td>{user.email}</td>
                <td>{user.phone}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};