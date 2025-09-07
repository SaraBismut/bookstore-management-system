import { useState, useEffect } from 'react';
//import { useParams } from 'react-router-dom';
import './App.css';
import Book from './components/Book';
import Books from './components/Books';
import AddBook from './components/AddBook';
import TopRatedBooks from './components/TopRatedBooks';
import { Route, Routes, useNavigate } from 'react-router-dom';
import Home from './components/Home';
import Layout from './components/Layout';
import NotFound from './components/NotFound';

function App() {
    const navigate = useNavigate();
    const [topRated, setTopRated] = useState([]);
    const [books, setBooks] = useState([]);

    async function postData(newBook) {
        const res = await fetch('http://localhost:3000/api/books', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newBook),
        });
        const data = await res.json();
        return data;
    }

    const fetchBooks = async () => {
        try {
            const res = await fetch('http://localhost:3000/api/books');
            const data = await res.json();

            const updatedData = data.map((book, index) => ({
                ...book,
                code: book.code || (index + 1), 
                rating: book.rating || 0, 
                numberOfRading: book.numberOfRading || 0, 
            }));
            setBooks(updatedData);

            const sortedBooks = [...updatedData].sort((a, b) => b.rating - a.rating);
            setTopRated(sortedBooks.slice(0, 3));
        } catch (error) {
            console.error("Failed to fetch books:", error);
        }
    };

    useEffect(() => {
        fetchBooks();
    }, []);

    const handleAddBook = async (bookToAdd) => {
        await postData(bookToAdd);
        fetchBooks(); 
        navigate('/Books');
    };

    return (
        <div>
            <Routes>
                <Route path="/" element={<Layout />}>
                    <Route path="/" element={<Home />} />
                    <Route index element={<Home />} />
                    <Route
                      path="top-rated-books"
                      element={<TopRatedBooks topRated={topRated} />}
                    />
                    <Route
                      path="Books"
                      element={
                        <div className="books-grid">
                          <Books books={books} setBooks={setBooks} setTopRated={setTopRated} />
                        </div>
                      }
                    />

                    <Route
                        path="newBook"
                        element={<AddBook onAddBook={handleAddBook} />}
                    />
                    <Route
                        path="book/:code"
                        element={<Book books={books} setBooks={setBooks} setTopRated={setTopRated} />}
                    />

                    <Route path="*" element={<NotFound />} />
                </Route>
            </Routes>
        </div>


    );
}

export default App;




//For client side only
//import React, { useState } from 'react';
//import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';
//import './App.css';
//import Book from './components/Book';
//import BooksData from './components/Books';
//import AddBook from './components/AddBook';
//
//function Home({ books, setBooks, setTopBooks, handleRemoveBook }) {
//  return (
//    <div className="App">
//      <h1> Book Store</h1>
//      <Link to="/add">
//        <button style={{ margin: '20px' }}> Add New Book</button>
//      </Link>
//      {books.map((book, index) => {
//        const authorToPass =
//          book.authorName === null || (typeof book.authorName === 'string' && book.authorName.trim() === '')
//            ? undefined
//            : book.authorName;
//
//        return (
//          <Book
//            key={index}
//            name={book.name}
//            authorName={authorToPass}
//            publishYear={book.publishYear}
//            numOfCopies={book.numOfCopies}
//            numPages={book.numPages}
//            price={book.price}
//            discountPercentages={book.discountPercentages}
//            categories={book.categories}
//            rating={book.rating}
//            numberOfRating={book.numberOfRating}
//            books={books}
//            setBooks={setBooks}
//            setTopBooks={setTopBooks}
//            onRemoveBook={handleRemoveBook}
//          />
//        );
//      })}
//    </div>
//  );
//}
//
//function App() {
//  const [books, setBooks] = useState(BooksData);
//  const [topBooks, setTopBooks] = useState([]);
//
//  const handleAddBook = (newBook) => {
//    const processedNewBook = {
//      ...newBook,
//      authorName: newBook.authorName === null || newBook.authorName.trim() === ''
//                    ? undefined
//                    : newBook.authorName
//    };
//    setBooks(prev => [...prev, processedNewBook]);
//  };
//
//  const handleRemoveBook = (bookName) => {
//    setBooks(prev => prev.filter(book => book.name !== bookName));
//  };
//
//  return (
//    <Router>
//      <Routes>
//        <Route path="/" element={
//          <Home
//            books={books}
//            setBooks={setBooks}
//            setTopBooks={setTopBooks}
//            handleRemoveBook={handleRemoveBook}
//          />
//        } />
//        <Route path="/add" element={
//          <AddBook onAddBook={handleAddBook} />
//        } />
//      </Routes>
//    </Router>
//  );
//}
//
//export default App;