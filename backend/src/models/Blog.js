const mongoose = require("mongoose");

const blogSchema = new mongoose.Schema(
  {
    userId: { type: String, index: true },
    title: { type: String, required: true, trim: true },
    content: { type: String, default: "" },
  },
  { timestamps: true }
);

blogSchema.index({ userId: 1, createdAt: -1 });

module.exports = mongoose.models.Blog || mongoose.model("Blog", blogSchema);
