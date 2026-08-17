const mongoose = require('mongoose');

// Shared by the Article/Category/Author Page Builder admin pages. Each
// "type" (article | category | author) has exactly one config document,
// storing the full `state` object produced by that builder's UI.
const pageBuilderConfigSchema = new mongoose.Schema(
  {
    type: { type: String, enum: ['article', 'category', 'author'], required: true, unique: true },
    data: { type: mongoose.Schema.Types.Mixed, default: {} }
  },
  { timestamps: true }
);

pageBuilderConfigSchema.methods.toSafeObject = function toSafeObject() {
  return this.data || {};
};

module.exports = mongoose.model('PageBuilderConfig', pageBuilderConfigSchema);
