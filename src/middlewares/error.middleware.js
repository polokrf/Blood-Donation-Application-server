const notFound = (req, res) => {
  res.status(404).send({ message: 'Not found' });
};

// Central error handler for unexpected failures. Express identifies this as
// an error handler because it has four arguments.
// eslint-disable-next-line no-unused-vars
const errorHandler = (error, req, res, next) => {
  console.error('[api:error]', error);

  if (res.headersSent) {
    return next(error);
  }

  const status = Number(error.status || error.statusCode) || 500;

  // Never leak internals for server-side failures. Client errors (for example
  // malformed JSON from express.json()) keep their original status and message.
  if (status >= 500) {
    return res.status(500).send({ message: 'Internal server error' });
  }

  return res.status(status).send({ message: error.message || 'Request failed' });
};

module.exports = { notFound, errorHandler };
