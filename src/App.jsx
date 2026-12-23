import React, { useState, useEffect, useMemo } from 'react';
import {
  Users, Star, Search, LayoutGrid, List,
  RotateCcw, RefreshCw, ChevronLeft, ChevronRight
} from 'lucide-react';
import { Button } from './components/Button';
import { Card } from './components/Card';
import { UserCard } from './components/UserCard';
import { UserTable } from './components/UserTable';
import { UserModal } from './components/UserModal';
import './App.css';

export default function App() {
  // Данные с API и состояния загрузки/ошибки
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Вкладка (все / избранное) и вид отображения (карточки / таблица)
  const [activeTab, setActiveTab] = useState('all');
  const [viewMode, setViewMode] = useState('grid');

  // Состояния фильтров и сортировки
  const [search, setSearch] = useState('');
  const [gender, setGender] = useState('any');
  const [country, setCountry] = useState('any');
  const [ageGroup, setAgeGroup] = useState('any');
  const [sortByAge, setSortByAge] = useState('none');

  // Пагинация
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(12);

  // Выбранный пользователь для модалки (null — закрыта)
  const [selectedUser, setSelectedUser] = useState(null);

  // Ленивая инициализация избранного из localStorage (один раз)
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem('favorites_users');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Сохраняем избранное в localStorage при каждом изменении
  useEffect(() => {
    localStorage.setItem('favorites_users', JSON.stringify(favorites));
  }, [favorites]);

  // Загрузка пользователей с API
  const fetchUsers = async () => {
    setLoading(true);
    setError('');

    try {
      const res = await fetch('https://dummyjson.com/users?limit=208');
      if (!res.ok) throw new Error('Ошибка загрузки');

      const data = await res.json();

      // Приводим данные API к удобной модели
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
      setLoading(false); // выключаем лоадер в любом случае
    }
  };

  // Загрузка один раз после монтирования
  useEffect(() => {
    fetchUsers();
  }, []);

  // Уникальные страны для select. useMemo — чтобы не пересчитывать каждый рендер
  const countries = useMemo(() => {
    const set = new Set(users.map((u) => u.country).filter(Boolean));
    return Array.from(set).sort();
  }, [users]);

  // Переключение избранного (функциональное обновление состояния)
  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  };

  // Локальное обновление пользователя после редактирования
  const handleUpdateUser = (updated) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === updated.id ? updated : u))
    );
    setSelectedUser(updated);
  };

  // Сброс всех фильтров
  const resetFilters = () => {
    setSearch('');
    setGender('any');
    setCountry('any');
    setAgeGroup('any');
    setSortByAge('none');
    setPage(1);
  };

  // Фильтрация + сортировка. useMemo пересчитывает только при изменении зависимостей
  const filteredUsers = useMemo(() => {
    // Копия массива, потому что sort() мутирует исходный массив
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

  // Общее количество страниц
  const totalPages = Math.max(1, Math.ceil(filteredUsers.length / perPage));

  // Если после фильтрации страниц меньше, сбрасываем на первую
  useEffect(() => {
    if (page > totalPages) setPage(1);
  }, [totalPages, page]);

  // Пользователи текущей страницы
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

        {/* Панель фильтров внутри нашего Card */}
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

        {/* Переключатель вида и количества на странице */}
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

        {/* Условный рендер состояний */}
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

            {/* Пагинация: первая, последняя и соседние страницы */}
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

        {/* Модалка поверх всего */}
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