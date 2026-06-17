function errorHandler(err, req, res, next) {
  if (err.status === 422 || err.errors) {
    return res.status(422).json({
      errors: err.errors || [{ msg: err.message }],
    });
  }

  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
}

module.exports = errorHandler;
