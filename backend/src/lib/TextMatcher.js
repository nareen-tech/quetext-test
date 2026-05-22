const STOP_WORDS = new Set([
  'the', 'a', 'an', 'is', 'are', 'was', 'were', 'of', 'in',
  'to', 'and', 'that', 'it', 'for', 'on', 'with', 'as', 'at',
  'by', 'this', 'be', 'or', 'not', 'from', 'but', 'have', 'has'
]);

export class TextMatcher {
  normalize(text) {
    if (!text || typeof text !== 'string') return '';
    // Lowercase, remove non-alphanumeric punctuation, collapse whitespaces
    return text
      .toLowerCase()
      .replace(/[^\w\s]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  tokenize(text) {
    const normalized = this.normalize(text);
    if (!normalized) return [];
    return normalized.split(' ').filter(t => t && !STOP_WORDS.has(t));
  }

  /**
   * Computes true character-level similarity using an optimized Levenshtein matrix
   */
  exactScore(a, b) {
    if (a === b) return 1.0;
    if (!a || !b) return 0.0;

    const m = a.length;
    const n = b.length;
    
    // Track edit distances using a rolling single-array window for space efficiency
    let prevRow = Array.from({ length: n + 1 }, (_, j) => j);
    let currRow = new Array(n + 1);

    for (let i = 1; i <= m; i++) {
      currRow[0] = i;
      for (let j = 1; j <= n; j++) {
        if (a[i - 1] === b[j - 1]) {
          currRow[j] = prevRow[j - 1];
        } else {
          currRow[j] = Math.min(
            prevRow[j] + 1,    // Deletion
            currRow[j - 1] + 1,  // Insertion
            prevRow[j - 1] + 1   // Substitution
          );
        }
      }
      prevRow = [...currRow];
    }

    const distance = prevRow[n];
    const maxLen = Math.max(m, n);
    return 1.0 - distance / maxLen;
  }

  compare(source, candidate) {
    const start = performance.now();

    // 1. Safe parsing inputs to string types
    const srcStr = typeof source === 'string' ? source : '';
    const candStr = typeof candidate === 'string' ? candidate : '';

    // 2. Extract normalized states
    const normSource = this.normalize(srcStr);
    const normCandidate = this.normalize(candStr);

    // Guard: True empty inputs (both completely null/undefined/empty)
    if (!srcStr && !candStr) {
      return {
        score: 0.0,
        strategies: { exact: 0.0, tokenOverlap: 0.0 },
        matchedTokens: [],
        processingMs: performance.now() - start
      };
    }

    // Rule: Identical strings (after normalization) must produce score 1.0
    if (normSource === normCandidate) {
      const tokens = [...new Set(this.tokenize(srcStr))];
      return {
        score: 1.0,
        strategies: { exact: 1.0, tokenOverlap: 1.0 },
        matchedTokens: tokens,
        processingMs: performance.now() - start
      };
    }

    // 3. Compute distinct strategies
    const exact = this.exactScore(normSource, normCandidate);

    const srcTokens = new Set(this.tokenize(srcStr));
    const candTokens = new Set(this.tokenize(candStr));
    
    const intersection = [...srcTokens].filter(t => candTokens.has(t));
    const union = new Set([...srcTokens, ...candTokens]);
    
    const tokenOverlap = union.size === 0 ? 0.0 : intersection.length / union.size;
    
    // 4. Score combination blending weights
    const score = (exact + tokenOverlap) / 2;

    return {
      score: Math.round(score * 1e6) / 1e6,
      strategies: { 
        exact: Math.round(exact * 1e6) / 1e6, 
        tokenOverlap: Math.round(tokenOverlap * 1e6) / 1e6 
      },
      matchedTokens: intersection,
      processingMs: performance.now() - start
    };
  }
}

