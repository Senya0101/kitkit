import React, { useState } from 'react';
import { Button } from './Button';

export const TodoForm = ({ onAdd }) => {
  // Контролируемые поля формы
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('normal');

  const handleSubmit = (e) => {
    e.preventDefault(); // не перезагружаем страницу
    if (!title.trim()) return; // пустую задачу не добавляем

    // Передаём объект задачи наверх
    onAdd({ id: Date.now(), title, priority, completed: false });
    setTitle(''); // очищаем поле после отправки
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Новая задача..."
        style={{ padding: '10px', flex: 1, border: '1px solid #ccc', borderRadius: '4px' }}
      />
      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
        style={{ padding: '10px', border: '1px solid #ccc', borderRadius: '4px' }}
      >
        <option value="normal">Обычный</option>
        <option value="high">Высокий</option>
      </select>
      <Button type="submit">Добавить</Button>
    </form>
  );
};