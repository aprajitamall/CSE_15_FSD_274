
const express = require('express');
const router = express.Router();

const {
    issueBook,
    getAllIssues,
    returnBook
} = require('../controllers/issueController');

// Issue a book
router.post('/', issueBook);

// Get all issue records
router.get('/', getAllIssues);

// Return a book
router.put('/:id/return', returnBook);

module.exports = router;
