const mongoose = require('mongoose');

// Only one header config document ever exists — it stores the full
// `state` object produced by the Header Builder admin page (layout,
// menu, topbar, rightside, font, breaking, mobile).
const headerConfigSchema = new mongoose.Schema(
  {
    data: { type: mongoose.Schema.Types.Mixed, default: {} }
  },
  { timestamps: true }
);

headerConfigSchema.methods.toSafeObject = function toSafeObject() {
  return this.data || {};
};

module.exports = mongoose.model('HeaderConfig', headerConfigSchema);
