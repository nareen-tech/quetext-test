import { TextMatcher } from '../src/lib/TextMatcher.js';

describe('TextMatcher Comprehensive Test Suite', () => {
  let matcher;

  beforeEach(() => {
    matcher = new TextMatcher();
  });

  // 1. Core Requirements From Prompt
  test('Requirement: Identical strings produce score 1.0', () => {
    const text = 'The quick brown fox jumps over the lazy dog.';
    const result = matcher.compare(text, text);
    expect(result.score).toBe(1.0);
    expect(result.strategies.exact).toBe(1.0);
    expect(result.strategies.tokenOverlap).toBe(1.0);
  });

  test('Requirement: Completely unrelated strings produce score below 0.3', () => {
    const source = 'Data privacy rules apply to cloud storage services.';
    const candidate = 'Apples grow well in sunny backyard orchards.';
    const result = matcher.compare(source, candidate);
    expect(result.score).toBeLessThan(0.3);
  });

  test('Requirement: Near-duplicate strings produce score above 0.7', () => {
    const source = 'Professional developers write automated tests before deploying code.';
    const candidate = 'Professional developers write dynamic tests before deploying code.';
    const result = matcher.compare(source, candidate);
    expect(result.score).toBeGreaterThan(0.7);
  });

  test('Requirement: Empty string inputs do not throw and return 0.0', () => {
    let result;
    expect(() => {
      result = matcher.compare('', '');
    }).not.toThrow();
    expect(result.score).toBe(0.0);
  });

  test('Requirement: Stop words are excluded from matchedTokens collection', () => {
    // 'the', 'is', 'in' are stop words and shouldn't appear in matchedTokens
    const source = 'The cat is in the box.';
    const candidate = 'A cat was in the warm box.';
    const result = matcher.compare(source, candidate);
    
    expect(result.matchedTokens).toContain('cat');
    expect(result.matchedTokens).toContain('box');
    expect(result.matchedTokens).not.toContain('the');
    expect(result.matchedTokens).not.toContain('is');
    expect(result.matchedTokens).not.toContain('in');
  });

  // 2. Alignment & Shift Bugs Verification (The Levenshtein Fix)
  test('Shift Fix: String shift (word insertion at beginning) maintains high score', () => {
    const source = 'backend testing is vital';
    const candidate = 'vital backend testing is vital'; 
    const result = matcher.compare(source, candidate);
    
    // The old index-by-index loop would yield ~0.0 exact match. 
    // Levenshtein correctly catches the overlapping alignment.
    expect(result.strategies.exact).toBeGreaterThan(0.7);
  });

  // 3. Normalization & Case Insensitivity Edge Cases
  test('Normalization: Strings that differ only by case and punctuation produce score 1.0', () => {
    const source = 'Hello, World!!!';
    const candidate = 'hello world';
    const result = matcher.compare(source, candidate);
    expect(result.score).toBe(1.0);
  });

  test('Normalization: Inputs that reduce to empty strings after punctuation strip score 1.0', () => {
    const source = '!!!';
    const candidate = '???';
    const result = matcher.compare(source, candidate);
    // They are identical empty strings after normalization
    expect(result.score).toBe(1.0);
  });
});