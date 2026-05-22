export const errorHandler = (err, req, res, next) => {
  console.error(err.message);
  res.status(500).json({ error: 'Internal server error' });
};

export const notFound = (req, res) => {
  res.status(404).json({ error: 'Route not found' });
};
