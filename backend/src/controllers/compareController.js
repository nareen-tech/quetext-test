import { TextMatcher } from '../lib/TextMatcher.js';

const matcher = new TextMatcher();

export const compare = (req, res) => {
  const { source, candidate } = req.body || {};

  if (source === undefined || source === null || candidate === undefined || candidate === null) {
    return res.status(400).json({ error: 'Both "source" and "candidate" fields are required.' });
  }

  res.json(matcher.compare(source, candidate));
};

export const health = (req, res) => {
  res.json({ status: 'ok' });
};
