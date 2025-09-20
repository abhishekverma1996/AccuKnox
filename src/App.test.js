import { render, screen } from '@testing-library/react';
import App from './App';

test('renders CNAPP Dashboard title', () => {
  render(<App />);
  const titleElement = screen.getByText(/CNAPP Dashboard/i);
  expect(titleElement).toBeInTheDocument();
});
