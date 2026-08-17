const mongoose = require('mongoose');

const subscriberSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    // Where they signed up from, e.g. 'header', 'footer', 'sidebar', 'cms-page'.
    source: { type: String, default: 'unknown' },
  },
  { timestamps: true }
);

subscriberSchema.methods.toSafeObject = function toSafeObject() {
  return {
    id: this._id,
    email: this.email,
    source: this.source,
    createdAt: this.createdAt,
  };
};

module.exports = mongoose.model('Subscriber', subscriberSchema);
