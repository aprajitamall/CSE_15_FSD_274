
require('dotenv').config();

const express = require('express');
const connectDB = require('./config/db');

const app = express();

// Middleware
app.use(express.json());

// MongoDB connection
connectDB();

// Book routes
const bookRoutes = require('./routes/bookRoutes');
app.use('/api/books', bookRoutes);

// Issue routes
const issueRoutes = require('./routes/issueRoutes');
app.use('/api/issues', issueRoutes);

// Default route
app.get('/', (req, res) => {
    res.status(200).json({
        message: 'Welcome to Library Management API'
    });
});

// Server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

