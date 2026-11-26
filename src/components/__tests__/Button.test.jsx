import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { Button } from '../Button';

test('рендерит текст и вызывает onClick', () => {
  const handleClick = jest.fn();
  
  render(<Button onClick={handleClick}>Нажми меня</Button>);
  
  const button = screen.getByText(/Нажми меня/i);
  expect(button).toBeInTheDocument();

  fireEvent.click(button);
  expect(handleClick).toHaveBeenCalledTimes(1);
});