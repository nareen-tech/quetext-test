import { useState } from 'react';
import { compareTexts } from '../services/api.js';

export default function Compare() {
  const [source, setSource] = useState('');
  const [candidate, setCandidate] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResult(null);
    try {
      setResult(await compareTexts(source, candidate));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <h1>🔍 Text Similarity Checker</h1>
      <div className="card">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="source">Source Text</label>
            <textarea id="source" value={source} onChange={(e) => setSource(e.target.value)} rows={4} placeholder="Enter the original text..." />
          </div>
          <div className="form-group">
            <label htmlFor="candidate">Candidate Text</label>
            <textarea id="candidate" value={candidate} onChange={(e) => setCandidate(e.target.value)} rows={4} placeholder="Enter text to compare..." />
          </div>
          <button type="submit" className="btn" disabled={loading}>
            {loading ? '⏳ Comparing...' : '🚀 Compare'}
          </button>
        </form>

        {error && <div className="error">❌ {error}</div>}

        {result && (
          <div className="results">
            <h2>📊 Results</h2>
            <div className="score-grid">
              <div className="score-item">
                <div className="value">{(result.score * 100).toFixed(1)}%</div>
                <div className="label">Overall Score</div>
              </div>
              <div className="score-item">
                <div className="value">{(result.strategies.exact * 100).toFixed(1)}%</div>
                <div className="label">Exact Match</div>
              </div>
              <div className="score-item">
                <div className="value">{(result.strategies.tokenOverlap * 100).toFixed(1)}%</div>
                <div className="label">Token Overlap</div>
              </div>
              <div className="score-item">
                <div className="value">{result.processingMs.toFixed(2)}ms</div>
                <div className="label">Processing Time</div>
              </div>
            </div>
            {result.matchedTokens.length > 0 && (
              <>
                <h3 style={{ marginTop: 20, color: '#555' }}>🏷️ Matched Tokens</h3>
                <div className="tokens">
                  {result.matchedTokens.map((t) => (
                    <span key={t} className="token-badge">{t}</span>
                  ))}
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </>
  );
}
