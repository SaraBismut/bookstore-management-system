import Book from "./Book";
import React from "react";

function Books(props) {
    const { books, setBooks, setTopRated } = props;

    return (
        <div className="books-container">
            {books.map((book) => (
                <Book
                    key={book.code}
                    {...book}
                    setBooks={setBooks}
                    setTopRated={setTopRated}
                />
            ))}
        </div>
    );
}

export default Books;
 


//For client side only
//import categories from './categories';
//
//const BooksData = [
//  {
//    name: "React Mastery",
//    authorName: "Sara Cohen",
//    publishYear: 2022,
//    numOfCopies: 5,
//    numPages: 300,
//    price: 120,
//    discountPercentages: 30,
//    categories: [categories[0], categories[2], categories[3]],
//    rating: 0.0,
//    numberOfRating: 0
//  },
//  {
//    name: "Learning Hooks",
//    publishYear: 2021,
//    numOfCopies: 1,
//    numPages: 250,
//    price: 90,
//    discountPercentages: 10,
//    categories: [categories[3], categories[4]],
//    rating: 0.0,
//    numberOfRating: 0
//  }
//];
//
//export default BooksData;
