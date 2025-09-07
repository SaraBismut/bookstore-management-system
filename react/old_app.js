//import { useState } from 'react';
//import Book from './components/Book';
//import AddBook from './components/AddBook';
//function App() {
//    const [books, setBooks] = useState([
//        {
//            name: "my first book",
//            authorName: "david levi",
//            publishYear: 2012,
//            numOfCopies: 5,
//            numPages: 100,
//            price: 80,
//            discountPercentages: 10,
//            categories: ["Fiction", "Drama"],
//        },
//    ]);
//    const [isAddingBook, setIsAddingBook] = useState(false);
//    function addBook(newBook) {
//        setBooks((prevBooks) => [...prevBooks, newBook]);
//    }
//    function removeBook(indexToRemove) {
//        setBooks((prevBooks) => prevBooks.filter((_, index) => index !== indexToRemove));
//    }
//    return (
//        <div>
//            {isAddingBook ? (
//                <AddBook addBook={addBook} goBack={() => setIsAddingBook(false)} />
//            ) : (
//                <>
//                    <button onClick={() => setIsAddingBook(true)}>Add Book</button>
//                    {books.map((book, index) => (
//                        <Book
//                            key={index}
//                            {...book}
//                            removeBook={() => removeBook(index)}
//                        />
//                    ))}
//                </>
//            )}
//        </div>
//    );
//}
//export default App;
//            <Book 
//name="my first book" authorName="david levi" publishYear={2012} numOfCopies={0} numPages={100} price={80} discountPercentages={10} categories={["Fiction", "Drama"]} 
///>
//<Book 
//    name="my book" authorName="david levi" publishYear={2014} numOfCopies={3} numPages={120} price={88} discountPercentages={50} categories={["Non-Fiction", "Adventure"]} 
///>
//<Book 
//    name="my book 2" authorName="david levi" publishYear={2018} numOfCopies={5} numPages={208} price={90} discountPercentages={0} categories={["Science", "Fantasy"]} 
///>
//<Book 
//    name="my book 3" authorName="david levi" publishYear={2018} numOfCopies={6} numPages={174} price={90} discountPercentages={10} categories={["Biography", "Thriller"]} 
///>
//<Book
//    name="my book 4" authorName="avraham golan" publishYear={2022} numOfCopies={6} numPages={378} pric={100} discountPercentages={15} categories={["Science","Geography"]}
///>
//    const removeBook = (index) => {
//        setBooks(prevBooks => prevBooks.filter((_, i) => i !== index));
//    };
    //const handleRatingChange = (index, newRating) => {
    //    setBooks(prevBooks => {
    //        const updatedBooks = [...prevBooks];
    //        const currentBook = updatedBooks[index];
    //        const totalRating = currentBook.rating * currentBook.numberOfRatings;
    //        currentBook.numberOfRatings += 1;
    //        currentBook.rating = (totalRating + newRating) / currentBook.numberOfRatings;
    //        return updatedBooks;
    //    });
    //};
//    return (
//        <>
//            <TopRatedBooks topRated={topRated} />
//            {isAdding ? (
//                <AddBook
//                    books={books}
//                    setBooks={setBooks}
//                    onBack={() => setIsAdding(false)}
//                />
//            ) : (
//                <>
//                    <ul>
//                        {books.map((book, index) => (
//                            <Book
//                            key={index}
//                            {...book}
//                            books={books}
//                            setBooks={setBooks}
//                            setTopBooks={settopRated}
//                            removeBook={removeBook}
//                            //onRatingChange={(newRating) => handleRatingChange(index, newRating)}
//                            />
//                        ))}
//                    </ul>
//                    <button onClick={() => setIsAdding(true)}>Add Book</button>
//                </>
//            )}
//        </>
//    );
//}
//export default App;

//26.2
////import { useState } from 'react';
//import { useState,useEffect } from 'react';
//import './App.css';
////import Categories from './components/Categories'; 
//import Book from './components/Book';
//import AddBook from './components/AddBook';
//import TopRatedBooks from './components/TopRatedBooks';
//
//function App() {
//    //const [books, setBooks] = useState([
//    //    { name: "My First Book", authorName: "David Levi", publishYear: 2012, numOfCopies: 0, numPages: 100, price: 80, discountPercentages: 10, categories: ["Fiction", "Drama"], rating: 0, numberOfRading: 1 },
//    //    { name: "Book1", authorName: "Avraham Mizrachi", publishYear: 2019, numOfCopies: 8, numPages: 103, price: 80, discountPercentages: 10, categories: ["Fiction", "Drama"], rating: 0, numberOfRading: 1 },
//    //    { name: "Book3", authorName: "David Levi", publishYear: 2022, numOfCopies: 20, numPages: 260, price: 95, discountPercentages: 15, categories: ["Plot", "Drama"], rating: 0, numberOfRading: 1 },
//    //    { name: "Book4", authorName: "Israel Meir", publishYear: 2023, numOfCopies: 12, numPages: 220, price: 145, discountPercentages: 20, categories: ["Biology", "Geography"], rating: 0, numberOfRading: 1 },
//    //]);
//
//    const [topRated, setTopRated] = useState([]);
//    const [isAdding, setIsAdding] = useState(false);
//    const [books, setBooks] = useState([]);
//    const [newBook, setNewBook] = useState(null); 
//
//    const [form, setForm] = useState({
//        name: '',
//        numOfCopies: 0,
//        price: 0,
//        rating: 0,
//        publishYear: 0,
//        discountPercentages: 0,
//        categories: ''
//    });
//    
//    const validateForm = (form) => {
//        const { name, authorName, publishYear, numOfCopies, numPages, price, discountPercentages, categories } = form;
//        if (!name || !authorName || !publishYear || !numOfCopies || !numPages || !price || !discountPercentages || !categories) {
//            alert('Please fill out all fields');
//            return false;
//        }
//        if (isNaN(publishYear) || isNaN(numOfCopies) || isNaN(numPages) || isNaN(price) || isNaN(discountPercentages)) {
//            alert('Please enter valid numbers for publish year, number of copies, number of pages, price, and discount percentages');
//            return false;
//        }
//        if (numOfCopies < 0) {
//            alert('Number of copies cannot be negative');
//            return false;
//        }
//        if (price<= 0) {
//            alert('Price must be positive');
//            return false;
//        }
//        return true;
//    };
//
//    const onBack = () => {
//        console.log("Back button clicked");
//    };
//    
//    async function postData(newBook) {
//        const res = await fetch('http://localhost:3000/api/books', {
//            method: 'POST',
//            headers: { 'Content-Type': 'application/json' },
//            body: JSON.stringify(newBook), 
//        });
//        const data = await res.json();
//        return data; 
//    }
//
//    //const fetchBooks = async () => {
//    //    const res = await fetch('http://localhost:3000/api/books');
//    //    const data = await res.json();
//    //    setBooks(data);
//    //};
//
//    const fetchBooks = async () => {
//        const res = await fetch('http://localhost:3000/api/books');
//        const data = await res.json();
//        
//        // בדיקה שהקוד קיים, ואם לא – יצירתו
//        const updatedData = data.map((book, index) => ({
//            code: book.code || index + 1, 
//            ...book
//        }));
//    
//        setBooks(updatedData);
//    };
//    
//
//    useEffect(() => {
//        if (newBook) { 
//            postData(newBook).then(() => {
//                fetchBooks(); // אחרי הוספה, טוענים מחדש את כל הספרים
//                setIsAdding(false); 
//            });
//        }
//    }, [newBook]); 
//
//    const send = () => {
//        if (!validateForm()) {
//            return;
//        }
//
//        const newBook = {
//            code: books.length + 1,
//            ...form,
//            publishYear: Number(form.publishYear),
//            numOfCopies: Number(form.numOfCopies),
//            numPages: Number(form.numPages),
//            price: Number(form.price),
//            discountPercentages: Number(form.discountPercentages),
//            categories: form.categories.split(',').map(c => c.trim()),
//            rating: 0,
//            numberOfRading: 0
//        };
//
//        setNewBook(newBook); 
//        setIsAdding(true); 
//        onBack(); 
//    };
//    
//
//    useEffect(()=>{
//        (async function(){
//            const res=await fetch('http://localhost:3000/api/books');
//            const data=await res.json();
//            setBooks(data);
//        })();}, []);
//
//    return (
//        <div>
//            <TopRatedBooks topRated={topRated} />
//            {isAdding ? (
//                <AddBook
//                    setBooks={setBooks}
//                    onBack={() => setIsAdding(false)}
//                />
//            ) : (
//                <>
//                
//                    <ul>
//                        {books.map((book, index) => (
//                            <Book
//                                //key={index}
//                                key={book.code || index}  
//                                code={book.code || index + 1}
//                                {...book}
//                                books={books}
//                                setBooks={setBooks}
//                                setTopRated={setTopRated}
//                            />
//                        ))}
//                    </ul>    
//                    <button onClick={() => setIsAdding(true)}>Add Book</button>
//                </>
//            )}
//        </div>
//    );
//}
//
//export default App;

import { useState, useEffect} from 'react';
import { useParams } from 'react-router-dom';
import './App.css';
import Book from './components/Book';
import Books from './components/Books';
import AddBook from './components/AddBook';
import TopRatedBooks from './components/TopRatedBooks';
import {Route,Routes,Link} from 'react-router-dom'
import Home from './components/Home'

function App() {
    const [topRated, setTopRated] = useState([]);
    const [isAdding, setIsAdding] = useState(false);
    const [books, setBooks] = useState([]);
    //const [newBook, setNewBook] = useState(null);
    const [newBook] = useState(null);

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
        const res = await fetch('http://localhost:3000/api/books');
        const data = await res.json();
        
        // בדיקה שהקוד קיים, ואם לא – יצירתו
        const updatedData = data.map((book, index) => ({
            code: book.code || index + 1, 
            ...book
        }));
    
        setBooks(updatedData);
    };

    useEffect(() => {
        if (newBook) { 
            postData(newBook).then(() => {
                fetchBooks(); // אחרי הוספה, טוענים מחדש את כל הספרים
                setIsAdding(false); 
            });
        }
    }, [newBook]); 

    useEffect(() => {
        (async function() {
            const res = await fetch('http://localhost:3000/api/books');
            const data = await res.json();
            setBooks(data);
        })();
    }, []);

    //return (
    //    <div>
    //        <TopRatedBooks topRated={topRated} />
    //        {isAdding ? (
    //            <AddBook
    //                setBooks={setBooks}
    //                onBack={() => setIsAdding(false)}
    //            />
    //        ) : (
    //            <>
    //                <ul>
    //                    {books.map((book, index) => (
    //                        <Book
    //                            key={book.code || index}  
    //                            code={book.code || index + 1}
    //                            {...book}
    //                            books={books}
    //                            setBooks={setBooks}
    //                            setTopRated={setTopRated}
    //                        />
    //                    ))}
    //                </ul>    
    //                <button onClick={() => setIsAdding(true)}>Add Book</button>
    //            </>
    //        )}
    //    </div>
    //);
    return(
        //<div>
        //    <Routes>
        //        <Route path="/" element={<Home />} />
        //        <Route path="Books" element={<Books surveys={surveys} . . . />} />
        //        <Route path="newSurvey" element={<CreateSurvey surveys={surveys} . . . />} />
        //    </Routes>
        //</div>
        <div>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="Books" element={<Books books={books} />} />
                <Route path="newSurvey" element={<AddBook books={books} />} /> 
                <Route path="book/:code" element={<Book inactiveColor={inactiveColor} setBooks={setBooks} />} />
            </Routes>

            <nav>
                <ul>
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/Books">Surveys</Link></li>
                    <li><Link to="/newSurvey">Create Survey</Link></li>
                </ul>
            </nav>
        </div>
    )
}

export default App;


//import { useState, useEffect } from 'react';
//import './App.css';
////import Categories from './components/Categories'; 
//import Book from './components/Book';
//import AddBook from './components/AddBook';
//import TopRatedBooks from './components/TopRatedBooks';
//
//function App() {
//    //const [books, setBooks] = useState([
//    //    { name: "My First Book", authorName: "David Levi", publishYear: 2012, numOfCopies: 0, numPages: 100, price: 80, discountPercentages: 10, categories: ["Fiction", "Drama"], rating: 0, numberOfRading: 1 },
//    //    { name: "Book1", authorName: "Avraham Mizrachi", publishYear: 2019, numOfCopies: 8, numPages: 103, price: 80, discountPercentages: 10, categories: ["Fiction", "Drama"], rating: 0, numberOfRading: 1 },
//    //    { name: "Book3", authorName: "David Levi", publishYear: 2022, numOfCopies: 20, numPages: 260, price: 95, discountPercentages: 15, categories: ["Plot", "Drama"], rating: 0, numberOfRading: 1 },
//    //    { name: "Book4", authorName: "Israel Meir", publishYear: 2023, numOfCopies: 12, numPages: 220, price: 145, discountPercentages: 20, categories: ["Biology", "Geography"], rating: 0, numberOfRading: 1 },
//    //]);
//
//    const [topRated, setTopRated] = useState([]);
//    const [isAdding, setIsAdding] = useState(false);
//    const [books, setBooks] = useState([]);
//
//    useEffect(() => {
//        (async function () {
//            const res = await fetch('http://localhost:3000/api/books');
//            const data = await res.json();
//            setBooks(data);
//        })();
//    }, []);
//
//    return (
//        <div>
//            <TopRatedBooks topRated={topRated} />
//            {isAdding ? (
//                <AddBook
//                    setBooks={setBooks}
//                    onBack={() => setIsAdding(false)}
//                />
//            ) : (
//                <>
//                    <ul>
//                        {books.map((book, index) => (
//                            <Book
//                                key={index}
//                                {...book}
//                                books={books}
//                                setBooks={setBooks}
//                                setTopRated={setTopRated}
//                            />
//                        ))}
//                    </ul>
//                    <button onClick={() => setIsAdding(true)}>Add Book</button>
//                </>
//            )}
//        </div>
//    );
//}
//
//export default App;

