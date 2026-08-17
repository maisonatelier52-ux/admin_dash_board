const mongoose = require('mongoose');

// A single block on the homepage, e.g. { id: "block-1", type: "heroStory", data: { ... } }
const blockSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    type: { type: String, required: true },
    data: { type: mongoose.Schema.Types.Mixed, default: {} }
  },
  { _id: false }
);

// There is only ever ONE homepage config document - it just holds the
// ordered list of blocks that make up the homepage, plus the section
// toggles/settings produced by the Homepage Builder admin page.
const homepageConfigSchema = new mongoose.Schema(
  {
    blocks: { type: [blockSchema], default: [] },
    hpSections: { type: mongoose.Schema.Types.Mixed, default: [] },
    hpSettings: { type: mongoose.Schema.Types.Mixed, default: {} }
  },
  { timestamps: true }
);

homepageConfigSchema.methods.toSafeObject = function toSafeObject() {
  return {
    blocks: this.blocks.map((b) => ({ id: b.id, type: b.type, data: b.data })),
    hpSections: this.hpSections,
    hpSettings: this.hpSettings
  };
};

module.exports = mongoose.model('HomepageConfig', homepageConfigSchema);