const mongoose = require('mongoose');

const mediaSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    url: { type: String, required: true },
    publicId: { type: String, required: true },
    size: { type: Number, default: 0 },
    type: { type: String, enum: ['image', 'video'], default: 'image' }
  },
  { timestamps: true }
);

mediaSchema.methods.toSafeObject = function toSafeObject() {
  return {
    id: this._id,
    name: this.name,
    src: this.url,
    size: this.size,
    type: this.type
  };
};

module.exports = mongoose.model('Media', mediaSchema);