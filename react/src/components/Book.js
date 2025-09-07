import React, { useState, useEffect } from 'react';
import './Book.css';
import { Link, useParams } from 'react-router-dom';

function Book(props) {
    const { code: routeCode } = useParams();
    const isSingleBookPage = !!routeCode;
    const initialProps = isSingleBookPage ? {} : props;

    const [bookData, setBookData] = useState(initialProps);
    const [loading, setLoading] = useState(isSingleBookPage);
    const [error, setError] = useState(null);

    const {
        code = '',
        name = '',
        authorName = 'anonymous',
        publishYear = 0,
        numOfCopies = 0,
        numPages = 0,
        price = 0,
        discountPercentages = 0,
        categories = [],
        rating = 0,
        numberOfRading = 0,
    } = bookData;
    
    const {
        setBooks,
        setTopRated,
    } = props;


    const [currentNumCopies, setCurrentNumCopies] = useState(numOfCopies);
    const [exertion, setExertion] = useState(false);
    const [tempRating, setTempRating] = useState(rating > 0 ? rating : 2.5); 
    const isOutOfStock = currentNumCopies === 0;
    const hasSignificantDiscount = discountPercentages > 20;
    const [showRating, setShowRating] = useState(false);
    
    useEffect(() => {
        if (isSingleBookPage) {
            const fetchBookDetails = async () => {
                try {
                    const res = await fetch(`http://localhost:3000/api/books`);
                    const data = await res.json();
                    const foundBook = data.find(b => b.code.toString() === routeCode);
    
                    if (foundBook) {
                        const initializedBook = {
                            ...foundBook,
                            authorName: foundBook.authorName || 'anonymous',
                            rating: foundBook.rating || 0,
                            numberOfRading: foundBook.numberOfRading || 0,
                        };
                        setBookData(initializedBook);
                        setCurrentNumCopies(initializedBook.numOfCopies);
                    } else {
                        setError("Book not found");
                    }
                } catch (err) {
                    setError("Failed to fetch book data");
                    console.error(err);
                } finally {
                    setLoading(false);
                }
            };
    
            fetchBookDetails();
        } else {
            const initializedProps = {
                ...props,
                authorName: props.authorName || 'anonymous',
            };
            setBookData(initializedProps);
            setCurrentNumCopies(props.numOfCopies);
            setLoading(false);
        }
    }, [routeCode, props]);


    if (loading) {
        return <div>Loading book details...</div>;
    }

    if (error) {
        return <div>Error: {error}</div>;
    }

    const handleRemoveBook = async () => {
        try {
            const res = await fetch(`http://localhost:3000/api/books/${code}`, {
                method: 'DELETE',
            });

            if (res.ok) {
                setBooks(prevBooks => {
                    const updatedBooks = prevBooks.filter((book) => book.code !== code);
                    const sortedBooks = [...updatedBooks].sort((a, b) => b.rating - a.rating);
                    setTopRated(sortedBooks.slice(0, 3));
                    return updatedBooks;
                });
                console.log(`Book with code ${code} removed successfully.`);
            } else {
                const errorData = await res.json();
                console.error("Failed to remove book from server:", errorData.error);
                alert("Failed to remove book from server: " + (errorData.error || "Unknown error"));
            }
        } catch (error) {
            console.error("Error during book removal:", error);
            alert("An error occurred while trying to remove the book.");
        }
    };

    const handleRatingInputChange = (e) => {
        setTempRating(parseFloat(e.target.value));
    };

    const handleRatingCommit = async () => {
        const newRatingValue = tempRating;
        if (isNaN(newRatingValue)) {
            console.error("Invalid rating value");
            return;
        }

        try {
            const res = await fetch(`http://localhost:3000/api/books/${code}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ newRating: newRatingValue }),
            });

            if (res.ok) {
                const updatedBookFromServer = await res.json();
                setBooks(prevBooks => {
                    const updatedBooks = prevBooks.map((book) =>
                        book.code === code ? updatedBookFromServer : book
                    );
                    const sortedBooks = [...updatedBooks].sort((a, b) => b.rating - a.rating);
                    setTopRated(sortedBooks.slice(0, 3));
                    return updatedBooks;
                });
            } else {
                const errorData = await res.json();
                console.error("Failed to update rating on server:", errorData.error);
                alert("Failed to update rating on server: " + (errorData.error || "Unknown error"));
            }
        } catch (error) {
            console.error("Error during rating update:", error);
            alert("An error occurred while trying to update the rating.");
        }
    };

    const handleUpdateCopies = async (newCopies) => {
        try {
            const res = await fetch(`http://localhost:3000/api/books/${code}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ numOfCopies: newCopies }),
            });
            if (res.ok) {
                 const updatedBookFromServer = await res.json();
                 setBooks(prevBooks => {
                     return prevBooks.map((book) =>
                         book.code === code ? updatedBookFromServer : book
                     );
                 });
            } else {
                const errorData = await res.json();
                console.error("Failed to update copies on server:", errorData.error);
                alert("Failed to update copies on server: " + (errorData.error || "Unknown error"));
            }
        } catch (error) {
            console.error("Error during copies update:", error);
            alert("An error occurred while trying to update the copies.");
        }
    };


    return (
        <div className={`book-container ${hasSignificantDiscount ? 'discount' : ''} ${exertion ? 'book-container2' : ''}`}>
            <Link to={`/book/${code}`}> 
                <h1 className={isOutOfStock ? 'out-of-stock' : ''}>{name}</h1>
            </Link>
            <p className={isOutOfStock ? 'out-of-stock' : ''}>Book Code: {code}</p>
            <p className={isOutOfStock ? 'out-of-stock' : ''}>Author: {authorName}</p>
            <p className={isOutOfStock ? 'out-of-stock' : ''}>Publish Year: {publishYear}</p>
            <p className={isOutOfStock ? 'out-of-stock' : ''}>Number of Copies: {currentNumCopies}</p>
            <input 
                type="number" 
                min="0" 
                value={currentNumCopies} 
                onChange={(e) => {
                    const newValue = Number(e.target.value);
                    if (newValue >= 0 && newValue>currentNumCopies) {
                        setCurrentNumCopies(newValue);
                    }
                }} 
            />

            <button 
              onClick={() => handleUpdateCopies(currentNumCopies)}
            >
              Update Copies
            </button>

            {isOutOfStock && <p className="out-of-stock-message">Out of stock!</p>}
            {!isOutOfStock && (
            <button 
              onClick={async () => {
                const newCopies = currentNumCopies - 1;
                if (newCopies >= 0) {
                    setCurrentNumCopies(newCopies);
                    handleUpdateCopies(newCopies);
                }
              }}
              disabled={currentNumCopies === 0}
            >
              Buy Book
            </button>
            )}



            <p className={isOutOfStock ? 'out-of-stock' : ''}>Number of Pages: {numPages}</p>
            <p className={isOutOfStock ? 'out-of-stock price' : 'price'}>Price: {price.toFixed(2)}</p>

            {discountPercentages > 0 && (
                <p className={isOutOfStock ? 'out-of-stock' : ''}>Discount: {discountPercentages}%</p>
            )}

            {discountPercentages > 0 && (
                <p className="price" style={isOutOfStock ? { color: 'gray' } : {}}>
                    Price after discount: {(price - (price * discountPercentages / 100)).toFixed(2)}
                </p>
            )}

            {!isOutOfStock && (
                <div>
                    <button onClick={() => console.log(`Book "${name}" added.`)}>Click me to add the book</button>
                    <button onClick={() => setExertion(!exertion)}>Click to mark as debated</button>
                </div>
            )}
          
            <h4 className={isOutOfStock ? 'out-of-stock' : ''}>Categories:</h4>
            <ul>
                {categories.map((category, index) => (
                    <li key={index} className={isOutOfStock ? 'out-of-stock' : ''}>{category}</li>
                ))}
            </ul> 

            <div>
                <p className={isOutOfStock ? 'out-of-stock' : ''}>Number Of Ratings: {numberOfRading}</p>
                <p className={isOutOfStock ? 'out-of-stock' : ''}>Average Rating: {rating.toFixed(1)}</p>

                {!showRating && (
                    <button onClick={() => setShowRating(true)}>Rate the book</button>
                )}
                {showRating && (
                    <div className="rating-container">
                        <div className="rating-labels">
                            <span>1</span><span>2</span><span>3</span><span>4</span><span>5</span>
                        </div>
                        <input 
                            type='range' 
                            min='1' 
                            max='5' 
                            step='1' 
                            value={tempRating}
                            onChange={handleRatingInputChange}
                            onMouseUp={handleRatingCommit}
                            onTouchEnd={handleRatingCommit}
                            //onBlur={handleRatingCommit}
                            className="rating-slider"
                        />
                    </div>
                )}
            </div>
            
            <button onClick={handleRemoveBook} className="remove-book">Remove Book</button>
        </div>
    );
}

Book.defaultProps = { authorName: "anonymous" }
export default Book;



//For client side only
//import React, { useState } from "react";
//import './Book.css';
//
//function Book(props) {
//  const {
//    name,
//    authorName="anonymous",
//    publishYear,
//    numOfCopies,
//    numPages,
//    price,
//    discountPercentages,
//    categories = [],
//    rating,
//    numberOfRating,
//    books = [],
//    setBooks = () => {},
//    setTopBooks = () => {},
//    onRemoveBook = () => {}
//  } = props;
//
//  console.log(authorName)
//
//  const [updateNumCopies, setNumCopies] = useState(numOfCopies);
//  const [exertion, setExertion] = useState(false);
//  const [currentRatingInput, setCurrentRatingInput] = useState(3); 
//
//  const isOutOfStock = updateNumCopies === 0;
//  const outOfStockClass = isOutOfStock ? 'out-of-stock' : '';
//  const hasSignificantDiscount = discountPercentages > 20;
//  const discountedPrice = price - (price * discountPercentages / 100);
//  const containerClass = `book-container ${hasSignificantDiscount ? 'discount' : ''} ${exertion ? 'book-container2' : ''}`;
//
//  const handleRatingChange = (e) => {
//    const newRating = parseFloat(e.target.value);
//    setCurrentRatingInput(newRating); 
//
//    const updatedBooks = [...books];
//    const book = updatedBooks.find(item => item.name === name);
//
//    if (book) {
//      const totalPrevious = book.rating * book.numberOfRating;
//      book.numberOfRating += 1;
//      book.rating = (totalPrevious + newRating) / book.numberOfRating;
//
//      updatedBooks.sort((a, b) => (b.rating / b.numberOfRating) - (a.rating / a.rubiRating));
//      setBooks(updatedBooks);
//      setTopBooks(updatedBooks.slice(0, 3));
//    }
//  };
//
//  return (
//    <div className={containerClass}>
//      <h1 className={outOfStockClass}>{name}</h1>
//      <p className={outOfStockClass}>Author: {authorName}</p>
//      <p className={outOfStockClass}>Publish Year: {publishYear}</p>
//      <p className={outOfStockClass}>Number of Copies: {updateNumCopies}</p>
//      <input
//        type="number"
//        value={updateNumCopies}
//        onChange={(e) => {
//          const newValue = Number(e.target.value);
//          if (newValue >= 0) {
//            setNumCopies(newValue);
//          }
//        }}
//        onBlur={() => console.log("Updated copies:", updateNumCopies)}
//      />
//
//      {updateNumCopies > 0 ? (
//        <>
//          <div>
//            <button onClick={() => setNumCopies(updateNumCopies - 1)}> 
//              buying a book
//            </button>
//            &nbsp;
//            <button onClick={() => console.log(`You added "${name}" to cart`)}>
//              Add to Cart
//            </button>
//          </div>
//          <p>
//            <button onClick={() => setExertion(!exertion)}>Mark as debated</button>
//          </p>
//        </>
//      ) : (
//        <p className="out-of-stock">Out of stock!</p>
//      )}
//
//      <p className={outOfStockClass}>Pages: {numPages}</p>
//      <p className={outOfStockClass}>Price: {price}</p>
//      <p className={outOfStockClass}>Discount: {discountPercentages}%</p>
//
//      {discountPercentages > 0 && (
//        <p className="price" style={isOutOfStock ? { color: 'gray' } : {}}>
//          Price after discount: {discountedPrice.toFixed(2)}
//        </p>
//      )}
//      
//      {console.log("categories:", name, categories)}
//      <h4 className={outOfStockClass}>Categories:</h4>
//      <ul>
//        {categories.map((cat, index) => (
//          <li key={index} className={outOfStockClass}>{cat}</li>
//        ))}
//      </ul>
//
//      {<p className={outOfStockClass}>Rating: {rating.toFixed(1)}</p>}
//      
//      <p className={outOfStockClass}>Number of Ratings: {numberOfRating}</p>
//
//      <div>
//        <label htmlFor="rating">Rate this book:</label>
//        <input
//          id="rating"
//          type="range"
//          min="1"
//          max="5"
//          step="1"
//          value={currentRatingInput}
//          onChange={handleRatingChange}
//        />
//        <span style={{ marginLeft: '10px' }}>{currentRatingInput} ⭐</span>
//      </div>
//
//      <button onClick={() => onRemoveBook(name)}>Remove Book</button>
//    </div>
//  );
//}
//
//Book.defaultProps = { authorName: "anonymous" }
//
//export default Book;