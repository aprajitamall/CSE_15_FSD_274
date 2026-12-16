
const Issue = require('../models/Issue');
const Book = require('../models/Book');

// Issue a book
exports.issueBook = async (req, res) => {
    try {
        const { studentName, bookId } = req.body;

        if (!studentName || !bookId) {
            return res.status(400).json({
                message: 'Student name and book ID are required'
            });
        }

        const book = await Book.findById(bookId);

        if (!book) {
            return res.status(404).json({
                message: 'Book not found'
            });
        }

        if (book.copies < 1) {
            return res.status(400).json({
                message: 'No copies available for issuing'
            });
        }

        book.copies -= 1;
        await book.save();

        const issue = await Issue.create({
            studentName,
            bookId
        });

        res.status(201).json({
            message: 'Book issued successfully',
            issue
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Get all issue records with book details
exports.getAllIssues = async (req, res) => {
    try {
        const issues = await Issue.find().populate('bookId');

        res.status(200).json(issues);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Return a book
exports.returnBook = async (req, res) => {
    try {
        const issue = await Issue.findById(req.params.id);

        if (!issue) {
            return res.status(404).json({
                message: 'Issue record not found'
            });
        }

        if (issue.status === 'Returned') {
            return res.status(400).json({
                message: 'Book has already been returned'
            });
        }

        const book = await Book.findById(issue.bookId);

        if (!book) {
            return res.status(404).json({
                message: 'Book not found'
            });
        }

        book.copies += 1;
        await book.save();

        issue.status = 'Returned';
        await issue.save();

        res.status(200).json({
            message: 'Book returned successfully',
            issue
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};
