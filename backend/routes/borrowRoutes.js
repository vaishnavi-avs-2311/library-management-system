import express from "express";
import Borrow from "../models/Borrow.js";
import Book from "../models/Book.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// Borrow a book
router.post("/:bookId", authMiddleware, async (req, res) => {
  try {
    const book = await Book.findById(req.params.bookId);

    if (!book || !book.available) {
      return res.status(400).json({ msg: "Book not available" });
    }

    const borrow = new Borrow({
      userId: req.user.id,
      bookId: book._id
    });

    await borrow.save();
    book.available = false;
    await book.save();

    res.json({ msg: "Book borrowed successfully" });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// Return a book
router.put("/return/:bookId", authMiddleware, async (req, res) => {
  try {
    const borrow = await Borrow.findOne({
      userId: req.user.id,
      bookId: req.params.bookId,
      returnDate: null
    });

    if (!borrow) return res.status(400).json({ msg: "Borrow record not found" });

    borrow.returnDate = new Date();
    await borrow.save();

    const book = await Book.findById(req.params.bookId);
    book.available = true;
    await book.save();

    res.json({ msg: "Book returned successfully" });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

export default router;