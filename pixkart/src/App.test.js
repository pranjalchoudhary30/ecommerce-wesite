import { render, screen } from '@testing-library/react';
import App from './App';

test('renders Pixkart header', () => {
  render(<App />);
  const linkElement = screen.getByText(/Welcome to Pixkart/i);
  expect(linkElement).toBeInTheDocument();
});
