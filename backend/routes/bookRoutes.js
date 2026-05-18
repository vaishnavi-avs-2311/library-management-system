import express from "express";
import Book from "../models/Book.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// Add book (admin only ideally)
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { title, author, category } = req.body;
    const book = new Book({ title, author, category });
    await book.save();
    res.status(201).json(book);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// Get all books
router.get("/", authMiddleware, async (req, res) => {
  try {
    const books = await Book.find();
    res.json(books);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

export default router;