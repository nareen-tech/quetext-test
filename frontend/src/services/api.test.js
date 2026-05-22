import { describe, it, expect, vi, beforeEach } from 'vitest';
import { compareTexts, checkHealth } from './api.js';

global.fetch = vi.fn();

beforeEach(() => {
  fetch.mockReset();
});

describe('compareTexts', () => {
  it('sends POST request and returns data on success', async () => {
    const mockResult = { score: 0.85, strategies: { exact: 0.8, tokenOverlap: 0.9 } };
    fetch.mockResolvedValueOnce({ ok: true, json: () => Promise.resolve(mockResult) });

    const result = await compareTexts('hello', 'hello world');

    expect(fetch).toHaveBeenCalledWith('/api/compare', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ source: 'hello', candidate: 'hello world' }),
    });
    expect(result).toEqual(mockResult);
  });

  it('throws error when response is not ok', async () => {
    fetch.mockResolvedValueOnce({ ok: false, json: () => Promise.resolve({ error: 'Invalid input' }) });

    await expect(compareTexts('', '')).rejects.toThrow('Invalid input');
  });
});

describe('checkHealth', () => {
  it('sends GET request and returns data', async () => {
    fetch.mockResolvedValueOnce({ json: () => Promise.resolve({ status: 'ok' }) });

    const result = await checkHealth();

    expect(fetch).toHaveBeenCalledWith('/api/health');
    expect(result).toEqual({ status: 'ok' });
  });
});
