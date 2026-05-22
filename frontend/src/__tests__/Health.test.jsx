import { render, screen, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import Health from '../pages/Health.jsx';

vi.mock('../services/api.js', () => ({
  checkHealth: vi.fn(),
}));

import { checkHealth } from '../services/api.js';

beforeEach(() => {
  vi.clearAllMocks();
});

describe('Health', () => {
  it('shows loading state initially', () => {
    checkHealth.mockReturnValue(new Promise(() => {}));
    render(<Health />);
    expect(screen.getByText('⏳ Checking...')).toBeInTheDocument();
  });

  it('shows success when API returns ok', async () => {
    checkHealth.mockResolvedValueOnce({ status: 'ok' });
    render(<Health />);
    await waitFor(() => {
      expect(screen.getByText('✅ API is running')).toBeInTheDocument();
    });
  });

  it('shows error when API call fails', async () => {
    checkHealth.mockRejectedValueOnce(new Error('Network error'));
    render(<Health />);
    await waitFor(() => {
      expect(screen.getByText('❌ API is down')).toBeInTheDocument();
    });
  });
});
