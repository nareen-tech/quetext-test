import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import Compare from '../pages/Compare.jsx';

vi.mock('../services/api.js', () => ({
  compareTexts: vi.fn(),
}));

import { compareTexts } from '../services/api.js';

beforeEach(() => {
  vi.clearAllMocks();
});

describe('Compare', () => {
  it('renders form with source and candidate textareas', () => {
    render(<Compare />);
    expect(screen.getByLabelText(/source text/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/candidate text/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /compare/i })).toBeInTheDocument();
  });

  it('submits form and displays results', async () => {
    compareTexts.mockResolvedValueOnce({
      score: 0.75,
      strategies: { exact: 0.7, tokenOverlap: 0.8 },
      processingMs: 1.23,
      matchedTokens: ['quick', 'fox'],
    });

    const user = userEvent.setup();
    render(<Compare />);

    await user.type(screen.getByLabelText(/source text/i), 'the quick fox');
    await user.type(screen.getByLabelText(/candidate text/i), 'a quick fox');
    await user.click(screen.getByRole('button', { name: /compare/i }));

    await waitFor(() => {
      expect(screen.getByText('75.0%')).toBeInTheDocument();
    });
    expect(screen.getByText('70.0%')).toBeInTheDocument();
    expect(screen.getByText('80.0%')).toBeInTheDocument();
    expect(screen.getByText('1.23ms')).toBeInTheDocument();
    expect(screen.getByText('quick')).toBeInTheDocument();
    expect(screen.getByText('fox')).toBeInTheDocument();
  });

  it('displays error message on API failure', async () => {
    compareTexts.mockRejectedValueOnce(new Error('Server error'));

    const user = userEvent.setup();
    render(<Compare />);

    await user.type(screen.getByLabelText(/source text/i), 'test');
    await user.type(screen.getByLabelText(/candidate text/i), 'test');
    await user.click(screen.getByRole('button', { name: /compare/i }));

    await waitFor(() => {
      expect(screen.getByText(/Server error/)).toBeInTheDocument();
    });
  });

  it('shows loading state while comparing', async () => {
    compareTexts.mockReturnValue(new Promise(() => {}));

    const user = userEvent.setup();
    render(<Compare />);

    await user.type(screen.getByLabelText(/source text/i), 'a');
    await user.type(screen.getByLabelText(/candidate text/i), 'b');
    await user.click(screen.getByRole('button', { name: /compare/i }));

    expect(screen.getByRole('button', { name: /comparing/i })).toBeDisabled();
  });
});
