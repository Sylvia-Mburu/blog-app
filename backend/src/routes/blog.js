const express = require("express");
const Blog = require("../models/Blog");
const router = express.Router();

// GET /api/blog?userId=abc123
router.get("/", async (req, res) => {
  const { userId } = req.query;
  const filter = userId ? { userId } : {};
  const blogs = await Blog.find(filter).sort({ createdAt: -1 });
  res.json(blogs);
});

// POST /api/blog
router.post("/", async (req, res) => {
  const { title, content, userId } = req.body;
  if (!title) return res.status(400).json({ message: "Give us the Title my guy..." });
  const blog = await Blog.create({ title, content, userId });
  res.status(201).json(blog);
});

// PUT /api/blog/:id
router.put("/:id", async (req, res) => {
  const { id } = req.params;
  const { title, content } = req.body;

  const updated = await Blog.findByIdAndUpdate(
    id,
    { $set: { title, content } },
    { new: true }
  );
  if (!updated) return res.status(404).json({ message: "Waaah there was nothing there..." });
  res.json(updated);
});

// DELETE /api/blog/:id
router.delete("/:id", async (req, res) => {
  const { id } = req.params;
  const result = await Blog.deleteOne({ _id: id });
  if (result.deletedCount === 0) return res.status(404).json({ message: "Nothing to delete..." });
  res.json({ ok: true });
});

module.exports = router;
