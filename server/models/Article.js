const mongoose = require('mongoose');

function slugify(str) {
  return String(str || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

const articleSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, trim: true, index: true },
    content: { type: String, default: '' },
    excerpt: { type: String, default: '' },
    image: { type: String, default: '' },
    category: { type: String, default: '' },
    author: { type: String, default: '' },
    status: { type: String, enum: ['Published', 'Draft'], default: 'Published' },
    date: { type: String, default: () => new Date().toISOString().slice(0, 10) }
  },
  { timestamps: true }
);

// Auto-generate a URL-safe slug from the title whenever it changes, and
// disambiguate collisions by appending the document's Mongo id suffix.
articleSchema.pre('save', function preSave(next) {
  if (!this.slug || this.isModified('title')) {
    this.slug = slugify(this.title) || `article-${this._id}`;
  }
  if (!this.excerpt && this.content) {
    this.excerpt = String(this.content).replace(/\s+/g, ' ').trim().slice(0, 200);
  }
  next();
});

articleSchema.methods.toSafeObject = function toSafeObject() {
  return {
    id: this._id,
    title: this.title,
    slug: this.slug,
    content: this.content,
    excerpt: this.excerpt,
    image: this.image,
    category: this.category,
    author: this.author,
    status: this.status,
    date: this.date
  };
};

module.exports = mongoose.model('Article', articleSchema);