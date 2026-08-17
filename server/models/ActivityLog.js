const mongoose = require('mongoose');

// Records a single admin action for the Dashboard's Recent Activity feed,
// e.g. { action: 'created', entityType: 'article', entityName: 'My Post', adminName: 'Admin' }
const activityLogSchema = new mongoose.Schema(
  {
    action: {
      type: String,
      required: true,
      enum: ['created', 'updated', 'deleted', 'published', 'unpublished']
    },
    entityType: {
      type: String,
      required: true,
      enum: ['article', 'category', 'author', 'media', 'slide', 'staticPage', 'homepage', 'header', 'footer']
    },
    entityName: { type: String, default: '' },
    adminName: { type: String, default: 'Admin' }
  },
  { timestamps: true }
);

activityLogSchema.methods.toSafeObject = function toSafeObject() {
  return {
    id: this._id,
    action: this.action,
    entityType: this.entityType,
    entityName: this.entityName,
    adminName: this.adminName,
    createdAt: this.createdAt
  };
};

module.exports = mongoose.model('ActivityLog', activityLogSchema);
