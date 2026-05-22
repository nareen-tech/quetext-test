import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, it, expect, vi } from 'vitest';
import App from '../App.jsx';

vi.mock('../pages/Compare.jsx', () => ({ default: () => <div>Compare Page</div> }));
vi.mock('../pages/Health.jsx', () => ({ default: () => <div>Health Page</div> }));

describe('App routing', () => {
  it('renders Compare page on /', () => {
    render(<MemoryRouter initialEntries={['/']}><App /></MemoryRouter>);
    expect(screen.getByText('Compare Page')).toBeInTheDocument();
  });

  it('renders Health page on /health', () => {
    render(<MemoryRouter initialEntries={['/health']}><App /></MemoryRouter>);
    expect(screen.getByText('Health Page')).toBeInTheDocument();
  });

  it('renders navigation links', () => {
    render(<MemoryRouter initialEntries={['/']}><App /></MemoryRouter>);
    expect(screen.getByRole('link', { name: /compare/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /health/i })).toBeInTheDocument();
  });
});
