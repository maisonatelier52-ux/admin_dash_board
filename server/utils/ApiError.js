/**
 * Custom error class carrying an HTTP status code so the central error
 * handler can respond with the right code/message instead of a generic 500.
 */
class ApiError extends Error {
  constructor(statusCode, message) {
    super(message);
    this.statusCode = statusCode;
    Error.captureStackTrace(this, this.constructor);
  }
}

module.exports = ApiError;
