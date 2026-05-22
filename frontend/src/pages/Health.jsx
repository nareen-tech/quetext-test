import { useState, useEffect } from 'react';
import { checkHealth } from '../services/api.js';

export default function Health() {
  const [status, setStatus] = useState(null);

  useEffect(() => {
    checkHealth().then(setStatus).catch(() => setStatus({ status: 'error' }));
  }, []);

  return (
    <>
      <h1>💚 API Health</h1>
      <div className="card">
        {status ? (
          <div className={`health-status ${status.status === 'ok' ? 'ok' : 'err'}`}>
            {status.status === 'ok' ? '✅ API is running' : '❌ API is down'}
          </div>
        ) : (
          <div className="health-status">⏳ Checking...</div>
        )}
      </div>
    </>
  );
}
