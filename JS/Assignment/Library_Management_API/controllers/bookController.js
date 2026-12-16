
const Book = require('../models/Book');

// Add a new book
exports.addBook = async (req, res) => {
    try {
        const { title, author, copies } = req.body;

        if (!title || !author || copies === undefined) {
            return res.status(400).json({
                message: 'Title, author and copies are required'
            });
        }

        if (copies < 0) {
            return res.status(400).json({
                message: 'Copies cannot be negative'
            });
        }

        const book = await Book.create({ title, author, copies });

        res.status(201).json({
            message: 'Book added successfully',
            book
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get all books
exports.getAllBooks = async (req, res) => {
    try {
        const books = await Book.find();

        res.status(200).json(books);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get book by ID
exports.getBookById = async (req, res) => {
    try {
        const book = await Book.findById(req.params.id);

        if (!book) {
            return res.status(404).json({
                message: 'Book not found'
            });
        }

        res.status(200).json(book);
    } catch (error) {
        res.status(400).json({ message: 'Invalid book ID' });
    }
};

// Update book
exports.updateBook = async (req, res) => {
    try {
        const { title, author, copies } = req.body;

        if (copies !== undefined && copies < 0) {
            return res.status(400).json({
                message: 'Copies cannot be negative'
            });
        }

        const book = await Book.findByIdAndUpdate(
            req.params.id,
            { title, author, copies },
            { new: true, runValidators: true }
        );

        if (!book) {
            return res.status(404).json({
                message: 'Book not found'
            });
        }

        res.status(200).json({
            message: 'Book updated successfully',
            book
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Delete book
exports.deleteBook = async (req, res) => {
    try {
        const book = await Book.findByIdAndDelete(req.params.id);

        if (!book) {
            return res.status(404).json({
                message: 'Book not found'
            });
        }

        res.status(200).json({
            message: 'Book deleted successfully'
        });
    } catch (error) {
        res.status(400).json({ message: 'Invalid book ID' });
    }
};
