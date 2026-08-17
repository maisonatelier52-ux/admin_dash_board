const mongoose = require('mongoose');

const CATEGORY_COLORS = ['#16a34a', '#1d4ed8', '#ea580c', '#7e22ce', '#ca8a04', '#dc2626'];

const categorySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, trim: true },
    color: { type: String, default: () => CATEGORY_COLORS[Math.floor(Math.random() * CATEGORY_COLORS.length)] }
  },
  { timestamps: true }
);

categorySchema.methods.toSafeObject = function toSafeObject() {
  return {
    id: this._id,
    name: this.name,
    slug: this.slug,
    color: this.color
  };
};

module.exports = mongoose.model('Category', categorySchema);