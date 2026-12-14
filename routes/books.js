const express = require("express");
const Book = require("../models/Book");

const router = express.Router();

// Search the Open Library API
router.get("/search", async (req, res) => {
  const query = (req.query.q || "").trim();
  if (!query) return res.redirect("/");

  try {
    const url = `https://openlibrary.org/search.json?q=${encodeURIComponent(query)}&limit=10`;
    const response = await fetch(url);
    const data = await response.json();

    const results = data.docs.map((doc) => ({
      title: doc.title,
      author: doc.author_name ? doc.author_name[0] : "Unknown",
      year: doc.first_publish_year,
      coverId: doc.cover_i,
    }));

    res.render("results", { query, results });
  } catch (err) {
    res.status(500).send("Error contacting Open Library: " + err.message);
  }
});

// Save a book to MongoDB
router.post("/save", async (req, res) => {
  const { title, author, year, coverId, note } = req.body;
  await Book.create({
    title,
    author,
    year: year ? Number(year) : undefined,
    coverId: coverId ? Number(coverId) : undefined,
    note,
  });
  res.redirect("/books/saved");
});

// List saved books from MongoDB
router.get("/saved", async (req, res) => {
  const books = await Book.find().sort({ savedAt: -1 });
  res.render("saved", { books });
});

// Delete a saved book
router.post("/delete/:id", async (req, res) => {
  await Book.findByIdAndDelete(req.params.id);
  res.redirect("/books/saved");
});

module.exports = router;
