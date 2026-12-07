// Custom middleware to log request method, url, status and duration
module.exports = function logRequest(req, res, next) {
  const start = process.hrtime.bigint();
  const { method, url } = req;

  // When response finishes, calculate duration and log
  res.on('finish', () => {
    const end = process.hrtime.bigint();
    const durationNs = end - start; // bigint
    const durationMs = Number(durationNs) / 1e6; // convert to ms
    console.log(`[Request] ${method} ${url} ${res.statusCode} - ${durationMs.toFixed(3)} ms`);
  });

  next();
};
