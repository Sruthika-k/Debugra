module.exports = (err, req, res, next) => {
  // Strip sensitive request config and request objects from Axios/HTTP errors to prevent leaking keys/headers
  const safeErr = { ...err };
  delete safeErr.config;
  delete safeErr.request;
  
  // Log only safe info
  console.error('❌ Error:', err.message);
  
  const status = err.status || 500;
  const isDev = process.env.NODE_ENV === 'development';
  const message = (status >= 400 && status < 500) || isDev
    ? (err.message || 'Internal server error')
    : 'Internal server error';

  res.status(status).json({
    error: message,
    ...(isDev && { stack: safeErr.stack }),
  });
};
