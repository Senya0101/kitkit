import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { TodoForm } from '../TodoForm';

test('позволяет ввести текст и отправить форму', () => {
  const mockOnAdd = jest.fn();
  
  render(<TodoForm onAdd={mockOnAdd} />);
  
  const input = screen.getByPlaceholderText('Новая задача...');
  
  fireEvent.change(input, { target: { value: 'Купить хлеб' } });
  expect(input.value).toBe('Купить хлеб');
  
  const button = screen.getByText('Добавить');
  fireEvent.click(button);
  
  expect(mockOnAdd).toHaveBeenCalledWith(
    expect.objectContaining({
      title: 'Купить хлеб',
      priority: 'normal',
      completed: false
    })
  );
  
  expect(input.value).toBe('');
});