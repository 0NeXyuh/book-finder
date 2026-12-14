const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
  title: { type: String, required: true },
  author: String,
  year: Number,
  coverId: Number,
  note: String,
  savedAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Book", bookSchema);
