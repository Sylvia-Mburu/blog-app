const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const { connectDB } = require("./config/db");
const blogRouter = require("./routes/blog"); // changed from notes to blog

dotenv.config();
const app = express();

connectDB();

app.use(
  cors({
    origin: process.env.ALLOWED_ORIGIN,
    methods: ["GET", "POST", "PUT", "DELETE"],
  })
);

app.use(express.json());

app.get("/", (req, res) => res.send("Blog API is up and running...")); // just update message
app.use("/api/blog", blogRouter); 

const PORT = process.env.PORT || 5000;

app.listen(PORT, () =>
  console.log(`API is on http://localhost:${PORT}`)
);
