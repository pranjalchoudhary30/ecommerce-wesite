import { render, screen } from '@testing-library/react';
import App from './App';

test('renders PixKart logo', () => {
  render(<App />);
  const linkElement = screen.getByRole('link', { name: /PixKart/i });
  expect(linkElement).toBeInTheDocument();
});
