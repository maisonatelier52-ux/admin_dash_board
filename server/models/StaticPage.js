const mongoose = require('mongoose');

const staticPageSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, trim: true },
    content: { type: String, default: '' },
    status: { type: String, enum: ['Published', 'Draft'], default: 'Published' }
  },
  { timestamps: true }
);

staticPageSchema.methods.toSafeObject = function toSafeObject() {
  return {
    id: this._id,
    name: this.name,
    slug: this.slug,
    content: this.content,
    status: this.status
  };
};

module.exports = mongoose.model('StaticPage', staticPageSchema);