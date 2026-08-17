const mongoose = require('mongoose');

function slugify(str) {
  return String(str || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

const authorSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    slug: { type: String, trim: true, index: true },
    gender: { type: String, default: '' },
    location: { type: String, default: '' },
    category: { type: String, default: '' },
    role: { type: String, default: '' },
    bio: { type: String, default: '' },
    aboutLong: { type: String, default: '' },
    image: { type: String, default: '' }
  },
  { timestamps: true }
);

authorSchema.pre('save', function preSave(next) {
  // Only auto-generate the slug when it's empty — once a slug exists
  // (whether auto-generated before or set manually via the form), leave
  // it alone even if the name changes, so existing article/page links
  // pointing at that slug never break.
  if (!this.slug) {
    this.slug = slugify(this.name) || `author-${this._id}`;
  } else {
    this.slug = slugify(this.slug);
  }
  next();
});

authorSchema.methods.toSafeObject = function toSafeObject() {
  return {
    id: this._id,
    name: this.name,
    email: this.email,
    slug: this.slug,
    gender: this.gender,
    location: this.location,
    category: this.category,
    role: this.role,
    bio: this.bio,
    aboutLong: this.aboutLong,
    image: this.image
  };
};

module.exports = mongoose.model('Author', authorSchema);