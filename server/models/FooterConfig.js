const mongoose = require('mongoose');

// Only one footer config document ever exists — it stores the full
// `state` object produced by the Footer Builder admin page (layout,
// background, columns, style, social, font, advanced).
const footerConfigSchema = new mongoose.Schema(
  {
    data: { type: mongoose.Schema.Types.Mixed, default: {} }
  },
  { timestamps: true }
);

footerConfigSchema.methods.toSafeObject = function toSafeObject() {
  return this.data || {};
};

module.exports = mongoose.model('FooterConfig', footerConfigSchema);
