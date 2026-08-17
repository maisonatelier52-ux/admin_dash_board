const ActivityLog = require('../models/ActivityLog');

/**
 * Records an admin action for the Dashboard's Recent Activity feed.
 * Fire-and-forget: never throws, never blocks the calling request -
 * a logging failure should never break the actual save/delete it's logging.
 */
async function logActivity({ action, entityType, entityName = '', adminName = 'Admin' }) {
  try {
    await ActivityLog.create({ action, entityType, entityName, adminName });
  } catch (err) {
    console.error('[activityLogger] failed to record activity:', err.message);
  }
}

module.exports = { logActivity };
