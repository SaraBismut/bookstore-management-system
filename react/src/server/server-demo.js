//const express = require('express');
//const cors = require('cors');
//const app = express();
//const port = 3000;
//
//let books = require('./books').books;
//
//app.use(cors());
//app.use(express.json());
//
//app.put('/api/books/:code', (req, res) => {
//    const { code } = req.params;
//    const updateData = req.body;
//    const bookIndex = books.findIndex(b => b.code.toString() === code);
//
//    if (bookIndex === -1) {
//        return res.status(404).send('Book not found.');
//    }
//
//    if (updateData.hasOwnProperty('numOfCopies')) {
//        books[bookIndex].numOfCopies = updateData.numOfCopies;
//        return res.send(books[bookIndex]);
//    }
//
//    if (updateData.hasOwnProperty('newRating')) {
//        const { newRating } = updateData;
//        const book = books[bookIndex];
//
//        const newNumberOfRatings = book.numberOfRading + 1;
//        const updatedRating = ((book.rating * book.numberOfRading) + newRating) / newNumberOfRatings;
//
//        book.rating = updatedRating;
//        book.numberOfRading = newNumberOfRatings;
//        return res.send(book);
//    }
//    
//    res.status(400).send('Invalid update request.');
//});
//
//app.get('/api/books', (req, res) => {
//    res.send(books);
//});
//
//app.post('/api/books', (req, res) => {
//    let newBook = { ...req.body };
//    const currentMax = books.length > 0 ? Math.max(...books.map(o => o.code)) : 0;
//    newBook.code = currentMax + 1;
//    newBook.rating = 0;
//    newBook.numberOfRading = 0;
//
//    books.push(newBook);
//    res.send(newBook);
//});
//
//app.delete('/api/books/:code', (req, res) => {
//    const { code } = req.params;
//    const initialLength = books.length;
//    books = books.filter(book => book.code.toString() !== code);
//
//    if (books.length < initialLength) {
//        res.status(200).json({ message: 'Book deleted successfully' });
//    } else {
//        res.status(404).json({ message: 'Book not found' });
//    }
//});
//
//app.listen(port, () => {
//    console.log(`Server is running on http://localhost:${port}`);
//});





// Server based on JSON data
const express = require('express');
const cors = require('cors');
const fs = require('fs'); 
const path = require('path');

const app = express();
const port = 3000;

const dataFilePath = path.join(__dirname, 'books.json');

let books = [];
try {
    const data = fs.readFileSync(dataFilePath, 'utf8');
    books = JSON.parse(data);
} catch (error) {
    console.error('Error reading books.json:', error);
}

app.use(cors());
app.use(express.json());

// פונקציית עזר לשמירת הנתונים בקובץ
const saveBooksToFile = () => {
    try {
        const data = JSON.stringify(books, null, 2);
        fs.writeFileSync(dataFilePath, data);
    } catch (error) {
        console.error('Error writing to books.json:', error);
    }
};

// עדכון ספר קיים (כמות או דירוג)
app.put('/api/books/:code', (req, res) => {
    const { code } = req.params;
    const updateData = req.body;
    const bookIndex = books.findIndex(b => b.code.toString() === code);

    if (bookIndex === -1) {
        return res.status(404).send('Book not found.');
    }

    // טיפול בעדכון כמות
    if (updateData.hasOwnProperty('numOfCopies')) {
        books[bookIndex].numOfCopies = updateData.numOfCopies;
    }
    // טיפול בעדכון דירוג
    else if (updateData.hasOwnProperty('newRating')) {
        const { newRating } = updateData;
        const book = books[bookIndex];

        const currentRating = parseFloat(book.rating) || 0;
        const currentNumOfRatings = parseInt(book.numberOfRading) || 0;

        const updatedRating = ((currentRating * currentNumOfRatings) + newRating) / (currentNumOfRatings + 1);

        book.rating = updatedRating;
        book.numberOfRading = currentNumOfRatings + 1;
    }
    else {
        return res.status(400).send('Invalid update request.');
    }

    // שמירת הנתונים המעודכנים בקובץ
    saveBooksToFile();
    // שליחת התשובה רק לאחר שמירת הנתונים
    res.send(books[bookIndex]);
});

// שליפת כל הספרים
app.get('/api/books', (req, res) => {
    res.send(books);
});

// הוספת ספר חדש
app.post('/api/books', (req, res) => {
    let newBook = { ...req.body };
    const currentMax = books.length > 0 ? Math.max(...books.map(o => o.code)) : 0;
    newBook.code = currentMax + 1;
    newBook.rating = 0;
    newBook.numberOfRading = 0;

    books.push(newBook);
    
    // שמירת הנתונים המעודכנים בקובץ
    saveBooksToFile();
    res.status(201).send(newBook);
});

app.delete('/api/books/:code', (req, res) => {
    const { code } = req.params;
    const initialLength = books.length;
    books = books.filter(book => book.code.toString() !== code);

    if (books.length < initialLength) {
        // שמירת הנתונים המעודכנים בקובץ
        saveBooksToFile();
        res.status(200).json({ message: 'Book deleted successfully' });
    } else {
        res.status(404).json({ message: 'Book not found' });
    }
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});