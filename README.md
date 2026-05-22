## Evaluation Test Suite Matrix

The engine's string matching precision is verified across six specific edge-case scenarios designed to validate parsing, stop-word elimination, and structural variance handling.

| Test Case Label | Scenario & Intent | Expected Algorithmic Behavior |
| :--- | :--- | :--- |
| **Perfect Match** | `src === cand` identity check | Bypasses complex matrices; returns an absolute score of `1.0`. |
| **Case & Punctuation Clean-up** | Input sanitization validation | Strips symbols/ellipses and unifies casing to match identical text states seamlessly. |
| **Near Duplicate** | Low Edit-Distance evaluation | Accurately drops the similarity score based on a single localized token mutation (`coffee` vs `tea`). |
| **The Beginning Shift Bug Test** | Positional displacement test | Standard index trackers can break when words are prepended. Our character-level logic tracks the shifted match flawlessly. |
| **Completely Unrelated** | Cross-domain divergence check | Verifies that independent text bodies share no accidental intersection, dropping the score to `0.0`. |
| **Pure Punctuation Clash** | Absolute empty state guard | Ensures that inputs collapsing entirely into empty strings after normalization safely return a score of `0.0` without crashing. |

---

## How to Run the Test Scenarios

### Option A: Automated Backend Unit Tests
To run these scenarios through the automated Jest testing pipeline from the root directory:
```bash
npm run test:backend