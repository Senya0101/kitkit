# Паличева  Есени
# React UI Kit:


## Установка и запуск
```bash
npm create vite@latest my-react-uikit -- --template react
cd my-react-uikit

npm install

npm install -D jest @testing-library/react @testing-library/jest-dom babel-jest @babel/preset-env @babel/preset-react
## для установление иконок
npm install lucide-react

npm run dev
npm install

npm test

# React UI Kit — Users App

Учебный проект: собственный UI Kit (`Button`, `Card`, `Modal`) и приложение для просмотра и управления базой пользователей из API `dummyjson.com/users`.

## Технологии

- React 18
- Vite
- lucide-react (иконки)
- Jest + React Testing Library (тесты)

## Структура проекта

```text
src/
├── components/
│   ├── __tests__/
│   │   ├── Button.test.jsx
│   │   └── TodoForm.test.jsx
│   ├── Button.jsx       # UI Kit: кнопка с вариантами
│   ├── Card.jsx         # UI Kit: карточка с header/children/footer
│   ├── Modal.jsx        # UI Kit: модальное окно с Escape и оверлеем
│   ├── UserCard.jsx     # Карточка пользователя на базе Card/Button
│   ├── UserTable.jsx    # Таблица пользователей
│   ├── UserModal.jsx    # Модалка деталей и редактирования
│   ├── TodoForm.jsx     # Учебный пример формы
│   └── TodoList.jsx     # Учебный пример списка
├── App.jsx              # Главный компонент, фильтры, пагинация, API
├── App.css              # Стили приложения
└── main.jsx             # Точка входа React


# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

//////////////////////////////////////
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: Inter, system-ui, -apple-system, sans-serif;
  background: #f5f6fa;
  color: #1f2937;
}

.app-layout {
  display: flex;
  min-height: 100vh;
}

.sidebar {
  width: 240px;
  background: #1e2235;
  color: #fff;
  padding: 24px 16px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.logo {
  font-size: 20px;
  font-weight: 700;
  margin-bottom: 28px;
  padding-left: 8px;
}

.nav {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.nav-btn {
  justify-content: flex-start;
  width: 100%;
}

.sidebar-footer {
  font-size: 13px;
  color: #94a3b8;
  padding: 12px 8px;
}

.main-content {
  flex: 1;
  padding: 28px 36px;
}

.top-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.filters-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
}

.search-box {
  display: flex;
  align-items: center;
  gap: 8px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 8px 12px;
  min-width: 220px;
  flex: 1;
}

.search-box input {
  border: none;
  outline: none;
  width: 100%;
  font-size: 14px;
}

.filters-bar select,
.per-page select {
  background: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 9px 12px;
  font-size: 14px;
  outline: none;
}

.view-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 18px;
}

.view-toggle {
  display: flex;
  gap: 6px;
}

.per-page {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: #6b7280;
}

.users-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
  gap: 18px;
}

.user-card {
  cursor: pointer;
  transition: 0.2s;
}

.user-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.08);
}

.user-card-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 12px;
}

.user-avatar {
  width: 72px;
  height: 72px;
  border-radius: 50%;
  object-fit: cover;
}

.user-name {
  font-size: 16px;
  margin-bottom: 8px;
}

.user-meta {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
  font-size: 13px;
}

.gender-badge {
  padding: 3px 8px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 500;
}

.gender-badge.female {
  background: #fce7f3;
  color: #be185d;
}

.gender-badge.male {
  background: #e0f2fe;
  color: #0369a1;
}

.user-age {
  color: #6b7280;
}

.user-info-row {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12.5px;
  color: #6b7280;
  margin-top: 6px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.table-wrapper {
  background: #fff;
  border-radius: 12px;
  overflow-x: auto;
}

.user-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
}

.user-table th,
.user-table td {
  padding: 12px 14px;
  border-bottom: 1px solid #f1f5f9;
  text-align: left;
}

.user-table tbody tr {
  cursor: pointer;
}

.user-table tbody tr:hover {
  background: #f8fafc;
}

.table-user-cell {
  display: flex;
  align-items: center;
  gap: 10px;
}

.table-avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  object-fit: cover;
}

.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 6px;
  margin-top: 26px;
}

.state-box {
  background: #fff;
  padding: 40px;
  text-align: center;
  border-radius: 12px;
  color: #6b7280;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}

.modal-body {
  display: flex;
  gap: 24px;
  margin-bottom: 24px;
}

.modal-avatar {
  width: 160px;
  height: 160px;
  border-radius: 12px;
  object-fit: cover;
}

.modal-right {
  flex: 1;
}

.modal-right h2 {
  margin-bottom: 8px;
}

.modal-meta {
  margin-bottom: 16px;
}

.modal-info-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
  font-size: 14px;
  color: #4b5563;
}

.modal-info-item {
  display: flex;
  align-items: center;
  gap: 10px;
}

.modal-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-top: 1px solid #f1f5f9;
  padding-top: 16px;
}

.modal-footer-right {
  display: flex;
  gap: 10px;
}

.edit-form {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.edit-form input {
  padding: 9px 12px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  font-size: 14px;
}
////////////////////////////
////////////маин
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
////////////////////////////апп джикс
import React, { useState, useEffect, useMemo } from 'react';
import {
  Users, Star, Search, LayoutGrid, List, RotateCcw, RefreshCw,
  ChevronLeft, ChevronRight, X, MapPin, Mail, Phone, Calendar,
  Edit2, Check
} from 'lucide-react';
import './App.css';

/* =========================================================
   ТЕМА 6: СТИЛИ В REACT
   Базовые стили и варианты кнопки.
   ========================================================= */
const buttonBase = {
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

const buttonVariants = {
  primary: { backgroundColor: '#4f46e5', color: '#fff' },
  secondary: { backgroundColor: '#6b7280', color: '#fff' },
  danger: { backgroundColor: '#dc2626', color: '#fff' },
  outline: { backgroundColor: '#fff', color: '#374151', borderColor: '#d1d5db' }
};

/* =========================================================
   ТЕМЫ 2, 3, 4, 7: JSX, КОМПОНЕНТЫ, PROPS, СОБЫТИЯ
   Button — базовый компонент UI Kit.
   ========================================================= */
export const Button = ({
  children,            // Тема 4: вложенное содержимое
  variant = 'primary', // значение по умолчанию
  onClick,             // Тема 7: обработчик клика
  disabled,
  type = 'button',     // чтобы кнопка не отправляла форму случайно
  className = '',
  style = {}
}) => {
  return (
    <button
      type={type}
      className={className}
      style={{
        ...buttonBase,
        ...buttonVariants[variant],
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

/* =========================================================
   ТЕМА 15: КОМПОЗИЦИЯ КОМПОНЕНТОВ
   Card принимает header, children и footer.
   ========================================================= */
export const Card = ({
  header,
  children,
  footer,
  className = '',
  onClick,
  style = {}
}) => {
  return (
    <div
      className={className}
      onClick={onClick}
      style={{
        border: '1px solid #e5e7eb',
        borderRadius: '12px',
        overflow: 'hidden',
        background: '#fff',
        ...style
      }}
    >
      {/* Тема 12: условный рендеринг шапки */}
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

      <div style={{ padding: '16px' }}>{children}</div>

      {/* Тема 12: условный рендеринг подвала */}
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

/* =========================================================
   ТЕМА 16: EFFECTS
   Modal: обработка Escape, блокировка скролла и cleanup.
   ========================================================= */
export const Modal = ({ isOpen, onClose, children, maxWidth = '720px' }) => {
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      window.addEventListener('keydown', handleEsc);
      document.body.style.overflow = 'hidden';
    }

    // cleanup: снимаем обработчик и возвращаем прокрутку
    return () => {
      window.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = 'auto';
    };
  }, [isOpen, onClose]);

  // Тема 12: если модалка закрыта — не рендерим
  if (!isOpen) return null;

  return (
    <div
      onClick={onClose}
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
        onClick={(e) => e.stopPropagation()} // клик внутри не закрывает окно
        style={{
          background: '#fff',
          padding: '24px',
          borderRadius: '16px',
          width: '100%',
          maxWidth,
          position: 'relative'
        }}
      >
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

/* =========================================================
   ТЕМЫ 4, 12, 15: КАРТОЧКА ПОЛЬЗОВАТЕЛЯ
   Использует Button и Card из UI Kit.
   ========================================================= */
export const UserCard = ({ user, isFavorite, onToggleFavorite, onOpen }) => {
  return (
    <Card className="user-card" onClick={() => onOpen(user)}>
      <div className="user-card-top">
        <img
          src={user.image}
          alt={user.fullName}
          className="user-avatar"
        />

        {/* stopPropagation: клик по звезде не открывает модалку */}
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

/* =========================================================
   ТЕМА 12: СПИСКИ
   Таблица пользователей.
   ========================================================= */
export const UserTable = ({ users, favorites, onToggleFavorite, onOpen }) => {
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
          {users.map((user) => {
            const isFav = favorites.includes(user.id);

            return (
              <tr key={user.id} onClick={() => onOpen(user)}>
                <td>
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

/* =========================================================
   ТЕМЫ 8, 9, 10, 14, 15, 16: МОДАЛКА ПОЛЬЗОВАТЕЛЯ
   Локальное состояние формы, контролируемые инпуты,
   редактирование и эффект при смене пользователя.
   ========================================================= */
export const UserModal = ({
  user,
  isOpen,
  isFavorite,
  onClose,
  onToggleFavorite,
  onUpdate
}) => {
  // Тема 8: локальное состояние режима редактирования
  const [isEditing, setIsEditing] = useState(false);

  // Тема 9: комплексное состояние формы
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: ''
  });

  // Тема 16: при смене пользователя заполняем форму заново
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

  // Тема 9, 14: создаём новый объект, не мутируя старый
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
          {/* Тема 12: форма или просмотр */}
          {isEditing ? (
            <div className="edit-form">
              {/* Тема 10: контролируемые поля */}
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

/* =========================================================
   ГЛАВНЫЙ КОМПОНЕНТ APP
   Темы: 2, 3, 8, 9, 11, 12, 13, 14, 16
   ========================================================= */
export default function App() {
  // Тема 8, 9: состояния данных
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Тема 13: состояние интерфейса поднято наверх
  const [activeTab, setActiveTab] = useState('all');
  const [viewMode, setViewMode] = useState('grid');

  // Тема 8: состояния фильтров
  const [search, setSearch] = useState('');
  const [gender, setGender] = useState('any');
  const [country, setCountry] = useState('any');
  const [ageGroup, setAgeGroup] = useState('any');
  const [sortByAge, setSortByAge] = useState('none');

  // Тема 14: состояние пагинации
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(12);

  // Тема 13: выбранный пользователь для модалки
  const [selectedUser, setSelectedUser] = useState(null);

  // Тема 16: ленивая инициализация избранного из localStorage
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem('favorites_users');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Тема 16: сохраняем избранное при каждом изменении
  useEffect(() => {
    localStorage.setItem('favorites_users', JSON.stringify(favorites));
  }, [favorites]);

  // Тема 16: загрузка пользователей с API
  const fetchUsers = async () => {
    setLoading(true);
    setError('');

    try {
      const res = await fetch('https://dummyjson.com/users?limit=208');
      if (!res.ok) throw new Error('Ошибка загрузки');

      const data = await res.json();

      // Тема 14: преобразование данных API в удобную модель
      const mapped = data.users.map((u) => ({
        id: u.id,
        fullName: `${u.firstName} ${u.lastName}`,
        email: u.email,
        gender: u.gender,
        age: u.age,
        image: u.image,
        phone: u.phone,
        city: u.address?.city || '',
        country: u.address?.country || 'Unknown',
        address: `${u.address?.address || ''}, ${u.address?.city || ''}, ${u.address?.country || ''}`,
        birthDate: u.birthDate || '01.01.1990'
      }));

      setUsers(mapped);
    } catch (err) {
      setError(err.message || 'Не удалось загрузить данные');
    } finally {
      // Тема 16: выполняется всегда
      setLoading(false);
    }
  };

  // Тема 16: загрузка один раз после монтирования
  useEffect(() => {
    fetchUsers();
  }, []);

  // Тема 11, 16: useMemo — список стран пересчитывается только при смене users
  const countries = useMemo(() => {
    const set = new Set(users.map((u) => u.country).filter(Boolean));
    return Array.from(set).sort();
  }, [users]);

  // Тема 9, 13: переключение избранного
  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  };

  // Тема 9, 13: локальное обновление пользователя
  const handleUpdateUser = (updated) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === updated.id ? updated : u))
    );
    setSelectedUser(updated);
  };

  // Тема 8: сброс фильтров
  const resetFilters = () => {
    setSearch('');
    setGender('any');
    setCountry('any');
    setAgeGroup('any');
    setSortByAge('none');
    setPage(1);
  };

  // Тема 11, 12, 14: фильтрация и сортировка
  const filteredUsers = useMemo(() => {
    // копия массива, чтобы sort не мутировал исходное состояние
    let result = [...users];

    if (activeTab === 'favorites') {
      result = result.filter((u) => favorites.includes(u.id));
    }

    if (search.trim()) {
      const q = search.trim().toLowerCase();
      result = result.filter(
        (u) =>
          u.fullName.toLowerCase().includes(q) ||
          u.email.toLowerCase().includes(q)
      );
    }

    if (gender !== 'any') {
      result = result.filter((u) => u.gender === gender);
    }

    if (country !== 'any') {
      result = result.filter((u) => u.country === country);
    }

    if (ageGroup === '18-25') result = result.filter((u) => u.age >= 18 && u.age <= 25);
    if (ageGroup === '26-35') result = result.filter((u) => u.age >= 26 && u.age <= 35);
    if (ageGroup === '36-50') result = result.filter((u) => u.age >= 36 && u.age <= 50);
    if (ageGroup === '50+') result = result.filter((u) => u.age > 50);

    if (sortByAge === 'asc') result.sort((a, b) => a.age - b.age);
    if (sortByAge === 'desc') result.sort((a, b) => b.age - a.age);

    return result;
  }, [users, activeTab, favorites, search, gender, country, ageGroup, sortByAge]);

  // Тема 14: количество страниц
  const totalPages = Math.max(1, Math.ceil(filteredUsers.length / perPage));

  // Тема 16: если страниц стало меньше — возвращаемся на первую
  useEffect(() => {
    if (page > totalPages) setPage(1);
  }, [totalPages, page]);

  // Тема 11, 14: срез пользователей текущей страницы
  const paginatedUsers = useMemo(() => {
    const start = (page - 1) * perPage;
    return filteredUsers.slice(start, start + perPage);
  }, [filteredUsers, page, perPage]);

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="logo">UI Kit Users</div>

        <nav className="nav">
          <Button
            variant={activeTab === 'all' ? 'primary' : 'outline'}
            className="nav-btn"
            onClick={() => { setActiveTab('all'); setPage(1); }}
          >
            <Users size={18} /> Пользователи
          </Button>

          <Button
            variant={activeTab === 'favorites' ? 'primary' : 'outline'}
            className="nav-btn"
            onClick={() => { setActiveTab('favorites'); setPage(1); }}
          >
            <Star size={18} /> Избранное ({favorites.length})
          </Button>
        </nav>

        <div className="sidebar-footer">
          Найдено пользователей: {filteredUsers.length}
        </div>
      </aside>

      <main className="main-content">
        <div className="top-header">
          <h1>{activeTab === 'all' ? 'Пользователи' : 'Избранное'}</h1>

          <Button variant="outline" onClick={fetchUsers}>
            <RefreshCw size={16} /> Обновить
          </Button>
        </div>

        {/* Тема 15: панель фильтров внутри Card из UI Kit */}
        <Card style={{ marginBottom: '18px' }}>
          <div className="filters-bar">
            <div className="search-box">
              <Search size={16} />
              <input
                value={search}
                onChange={(e) => { setSearch(e.target.value); setPage(1); }}
                placeholder="Поиск по имени или email..."
              />
            </div>

            <select
              value={gender}
              onChange={(e) => { setGender(e.target.value); setPage(1); }}
            >
              <option value="any">Пол: Любой</option>
              <option value="female">Женщина</option>
              <option value="male">Мужчина</option>
            </select>

            <select
              value={country}
              onChange={(e) => { setCountry(e.target.value); setPage(1); }}
            >
              <option value="any">Страна: Любая</option>
              {countries.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>

            <select
              value={ageGroup}
              onChange={(e) => { setAgeGroup(e.target.value); setPage(1); }}
            >
              <option value="any">Возраст: Любой</option>
              <option value="18-25">18–25</option>
              <option value="26-35">26–35</option>
              <option value="36-50">36–50</option>
              <option value="50+">50+</option>
            </select>

            <select
              value={sortByAge}
              onChange={(e) => setSortByAge(e.target.value)}
            >
              <option value="none">Сортировка: без</option>
              <option value="asc">Возраст ↑</option>
              <option value="desc">Возраст ↓</option>
            </select>

            <Button variant="outline" onClick={resetFilters}>
              <RotateCcw size={16} /> Сбросить
            </Button>

            <Button onClick={() => setPage(1)}>Применить</Button>
          </div>
        </Card>

        <div className="view-bar">
          <div className="view-toggle">
            <Button
              variant={viewMode === 'grid' ? 'primary' : 'outline'}
              style={{ padding: '8px' }}
              onClick={() => setViewMode('grid')}
            >
              <LayoutGrid size={18} />
            </Button>

            <Button
              variant={viewMode === 'table' ? 'primary' : 'outline'}
              style={{ padding: '8px' }}
              onClick={() => setViewMode('table')}
            >
              <List size={18} />
            </Button>
          </div>

          <div className="per-page">
            Показывать:
            <select
              value={perPage}
              onChange={(e) => { setPerPage(Number(e.target.value)); setPage(1); }}
            >
              <option value={12}>12</option>
              <option value={24}>24</option>
              <option value={48}>48</option>
            </select>
          </div>
        </div>

        {/* Тема 12: условные состояния */}
        {loading && <div className="state-box">Загрузка пользователей...</div>}

        {error && (
          <div className="state-box error">
            {error}
            <Button onClick={fetchUsers}>Повторить</Button>
          </div>
        )}

        {!loading && !error && filteredUsers.length === 0 && (
          <div className="state-box">Пользователи не найдены</div>
        )}

        {!loading && !error && filteredUsers.length > 0 && (
          <>
            {viewMode === 'grid' ? (
              <div className="users-grid">
                {paginatedUsers.map((user) => (
                  <UserCard
                    key={user.id}
                    user={user}
                    isFavorite={favorites.includes(user.id)}
                    onToggleFavorite={toggleFavorite}
                    onOpen={setSelectedUser}
                  />
                ))}
              </div>
            ) : (
              <UserTable
                users={paginatedUsers}
                favorites={favorites}
                onToggleFavorite={toggleFavorite}
                onOpen={setSelectedUser}
              />
            )}

            {/* Тема 12, 14: пагинация */}
            <div className="pagination">
              <Button
                variant="outline"
                disabled={page === 1}
                onClick={() => setPage(page - 1)}
              >
                <ChevronLeft size={16} />
              </Button>

              {Array.from({ length: totalPages }, (_, i) => i + 1)
                .filter((p) => p === 1 || p === totalPages || Math.abs(p - page) <= 1)
                .map((p, idx, arr) => (
                  <React.Fragment key={p}>
                    {idx > 0 && arr[idx - 1] !== p - 1 && (
                      <span className="dots">...</span>
                    )}
                    <Button
                      variant={p === page ? 'primary' : 'outline'}
                      onClick={() => setPage(p)}
                    >
                      {p}
                    </Button>
                  </React.Fragment>
                ))}

              <Button
                variant="outline"
                disabled={page === totalPages}
                onClick={() => setPage(page + 1)}
              >
                <ChevronRight size={16} />
              </Button>
            </div>
          </>
        )}

        {/* Тема 13, 15: модалка получает данные и колбэки сверху */}
        <UserModal
          user={selectedUser}
          isOpen={Boolean(selectedUser)}
          isFavorite={selectedUser ? favorites.includes(selectedUser.id) : false}
          onClose={() => setSelectedUser(null)}
          onToggleFavorite={toggleFavorite}
          onUpdate={handleUpdateUser}
        />
      </main>
    </div>
  );
}
