// index.js (ya server.js)
const express = require("express");
const cors = require("cors");
const app = express();
app.use(cors());
app.use(express.json());

let posts = [
  { id: 1, title: "First Blog", content: "This is my first blog post" },
  { id: 2, title: "Second Blog", content: "Another blog post here" },
];

// GET all posts
app.get("/api/posts", (req, res) => {
  res.json(posts);
});

// ADD a post
app.post("/api/posts", (req, res) => {
  const newPost = {
    id: posts.length + 1,
    title: req.body.title,
    content: req.body.content,
  };
  posts.push(newPost);
  res.json(newPost);
});

// ✅ DELETE a post
app.delete("/api/posts/:id", (req, res) => {
  const id = parseInt(req.params.id);
  posts = posts.filter((post) => post.id !== id);
  res.json({ message: "Post deleted successfully" });
});

// Start server
app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
