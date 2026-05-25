import { render, screen } from '@testing-library/react';
import App from './App';

beforeEach(() => {
  global.fetch = jest.fn(() =>
    Promise.resolve({
      ok: true,
      json: () => Promise.resolve({ message: 'Hello from the server!' }),
    })
  );
});

afterEach(() => {
  jest.restoreAllMocks();
});

test('renders the CureBYTES home page', async () => {
  render(<App />);
  expect(screen.getByText(/welcome to curebytes/i)).toBeInTheDocument();
  expect(await screen.findByText(/hello from the server/i)).toBeInTheDocument();
});
