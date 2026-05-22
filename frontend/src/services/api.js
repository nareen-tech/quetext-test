const BASE = '/api';

export const compareTexts = async (source, candidate) => {
  const res = await fetch(`${BASE}/compare`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ source, candidate }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error);
  return data;
};

export const checkHealth = async () => {
  const res = await fetch(`${BASE}/health`);
  return res.json();
};
