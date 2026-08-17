/**
 * Standard, consistent API response shape used across every controller:
 *   { success, message, data }
 */
function sendSuccess(res, { statusCode = 200, message = 'Success', data = null } = {}) {
  return res.status(statusCode).json({ success: true, message, data });
}

module.exports = { sendSuccess };
