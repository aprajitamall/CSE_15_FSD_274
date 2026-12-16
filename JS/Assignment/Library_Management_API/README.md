# Library Management API

A RESTful Library Management API built using **Node.js, Express.js, MongoDB, and Mongoose**. It allows librarians to manage books, issue books to students, and process book returns while automatically maintaining available book copies.

## Features

### 1. Book Management
- Add new books.
- Retrieve all books.
- Retrieve a book by ID.
- Update book details.
- Delete books.
- Validate required fields and prevent negative copies.

### 2. Book Issue and Return
- Issue books to students.
- Check book availability before issuing.
- Automatically decrease available copies when a book is issued.
- Retrieve all issue records with populated book details.
- Return issued books.
- Automatically increase available copies after a return.
- Prevent duplicate book returns.

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- JavaScript
- dotenv
- PowerShell (`Invoke-RestMethod`) for API testing

## Project Structure

```text
Library_Management_API/
│
├── config/
│   └── db.js
│
├── models/
│   ├── Book.js
│   └── Issue.js
│
├── controllers/
│   ├── bookController.js
│   └── issueController.js
│
├── routes/
│   ├── bookRoutes.js
│   └── issueRoutes.js
│
├── screenshots/
│
├── server.js
├── .env
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/aprajitamall/CSE_15_FSD_274.git
```

Navigate to the project directory:

```bash
cd Library_Management_API
```

### 2. Install dependencies

The project uses Express, Mongoose, and dotenv.

```bash
npm install express mongoose dotenv
```

### 3. Configure environment variables

Create a `.env` file in the project root:

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
```

Replace the MongoDB URI with your own MongoDB connection string.

### 4. Start the server

```bash
node server.js
```

Expected output:

```text
Server running on port 3000
MongoDB Connected Successfully
```

Base URL:

```text
http://localhost:3000
```

## API Endpoints

### Book Management APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/books` | Add a new book |
| GET | `/api/books` | Get all books |
| GET | `/api/books/:id` | Get book by ID |
| PUT | `/api/books/:id` | Update book |
| DELETE | `/api/books/:id` | Delete book |

### Issue and Return APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/issues` | Issue a book |
| GET | `/api/issues` | Get all issue records with book details |
| PUT | `/api/issues/:id/return` | Return an issued book |

## Sample API Requests

### 1. Add a Book

**POST** `/api/books`

Request Body:

```json
{
  "title": "The Alchemist",
  "author": "Paulo Coelho",
  "copies": 5
}
```

### 2. Issue a Book

**POST** `/api/issues`

Request Body:

```json
{
  "studentName": "Rahul Sharma",
  "bookId": "YOUR_BOOK_ID"
}
```

### 3. Return a Book

**PUT** `/api/issues/YOUR_ISSUE_ID/return`

Successful response:

```json
{
  "message": "Book returned successfully"
}
```

## Business Logic

- A book can only be issued if it exists and has at least one available copy.
- Issuing a book decreases its available copies by one.
- Returning a book increases its available copies by one.
- An already-returned book cannot be returned again.
- Issue records maintain the student name, book reference, issue date, and status.

## Screenshots

API testing screenshots are available in the `screenshots/` folder.

<!-- Add screenshots below after saving them in the screenshots folder. -->

Example:

```markdown
![Get All Books](screenshots/get-books.png)
![Add Book](screenshots/add-book.png)
![Issue Book](screenshots/issue-book.png)
![Return Book](screenshots/return-book.png)
![Duplicate Return](screenshots/duplicate-return.png)
```

## HTTP Status Codes

| Status Code | Meaning |
|---|---|
| 200 | Request successful |
| 201 | Resource created successfully |
| 400 | Invalid request or validation error |
| 404 | Resource not found |
| 500 | Internal server error |

## Security

- MongoDB connection details are stored in `.env`.
- `.env` and `node_modules/` are excluded using `.gitignore`.
- Never upload database credentials to GitHub.

## Author

**Aprajita Mall**

B.Tech – Computer Science and Engineering

ABES Engineering College

---

**Project:** Library Management API  
**Status:** Completed