const mongoose = require('mongoose');

const slideSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    sub: { type: String, default: '' },
    img: { type: String, default: '' },
    btnText: { type: String, default: '' },
    btnLink: { type: String, default: '' },
    order: { type: Number, default: 0 }
  },
  { timestamps: true }
);

slideSchema.methods.toSafeObject = function toSafeObject() {
  return {
    id: this._id,
    title: this.title,
    sub: this.sub,
    img: this.img,
    btnText: this.btnText,
    btnLink: this.btnLink,
    order: this.order
  };
};

module.exports = mongoose.model('Slide', slideSchema);