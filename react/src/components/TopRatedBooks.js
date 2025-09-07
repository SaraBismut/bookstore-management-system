import React from 'react';
import './TopRatedBooks.css';

function TopRatedBooks({ topRated }) {
    return (
        <div className="top-rated-books-container">
            <h2 className="top-rated-title">Top Rated Books</h2>
            {topRated.length > 0 ? (
                <ul className="top-rated-list">
                    {topRated.map((book, index) => (
                        <li key={index} className="top-rated-item">
                            <span className="book-name">{book.name}</span>
                            <span className="book-rating">Rating: {book.rating.toFixed(1)}</span>
                        </li>
                    ))}
                </ul>
            ) : (
                <p className="no-books-message">No top-rated books available</p>
            )}
        </div>
    );
}

export default TopRatedBooks;