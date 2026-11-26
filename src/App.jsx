import React, { useState, useEffect } from 'react';
import { Card } from './components/Card';
import { TodoForm } from './components/TodoForm';
import { TodoList } from './components/TodoList';
import { Modal } from './components/Modal';
import { Button } from './components/Button';

export default function App() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('todos');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = (todo) => setTodos([...todos, todo]);
  const toggleTodo = (id) => setTodos(todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  const deleteTodo = (id) => setTodos(todos.filter(t => t.id !== id));

  return (
    <div style={{ maxWidth: '600px', margin: '40px auto', fontFamily: 'sans-serif' }}>
      <h1>UI Kit: Task Manager</h1>
      
      <Button onClick={() => setIsModalOpen(true)}>Открыть настройки</Button>

      <Card header="Мои задачи" footer={`Всего задач: ${todos.length}`}>
        <TodoForm onAdd={addTodo} />
        <TodoList todos={todos} onToggle={toggleTodo} onDelete={deleteTodo} />
      </Card>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <h2>Настройки</h2>
        <p>Здесь могла быть ваша реклама.</p>
      </Modal>
    </div>
  );
}