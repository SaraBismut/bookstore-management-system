import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './AddBook.css'; 

const generalCategories = [
  "Fiction", "Non-fiction", "Science", "History", "Biography", "Children", "Religion", "Technology", "Self-help"
];

function AddBook({ onAddBook }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    authorName: '',
    publishYear: '',
    numOfCopies: '',
    numPages: '',
    price: '',
    discountPercentages: '',
    categories: [],
    newCategoryInput: ''
  });

  const handleChange = (e) => {
    const { name, value, checked } = e.target;
    if (name === "categories") {
      setForm(prev => ({
        ...prev,
        categories: checked
          ? [...prev.categories, value]
          : prev.categories.filter(c => c !== value)
      }));
    } else {
      setForm(prev => ({ ...prev, [name]: value }));
    }
  };

  const addNewCategory = () => {
    const input = form.newCategoryInput.trim();
    if (!input) return;

    const newCategories = input
      .split(',')
      .map(c => c.trim())
      .filter(c => c && !form.categories.includes(c));

    if (newCategories.length > 0) {
      setForm(prev => ({
        ...prev,
        categories: [...prev.categories, ...newCategories],
        newCategoryInput: ''
      }));
    }
  };

  const validateForm = () => {
    const { name, publishYear, numOfCopies, numPages, price, discountPercentages, categories } = form;
    if (!name || !publishYear || !numOfCopies || !numPages || !price || !discountPercentages || categories.length === 0) {
      alert('Please fill out all fields and select at least one category');
      return false;
    }
    if (isNaN(publishYear) || isNaN(numOfCopies) || isNaN(numPages) || isNaN(price) || isNaN(discountPercentages)) {
      alert('Please enter valid numbers for publish year, number of copies, number of pages, price, and discount percentages');
      return false;
    }
    return true;
  };

  const send = async () => {
    if (!validateForm()) return;

    const newBookData = {
      ...form,
      publishYear: Number(form.publishYear),
      numOfCopies: Number(form.numOfCopies),
      numPages: Number(form.numPages),
      price: Number(form.price),
      discountPercentages: Number(form.discountPercentages),
      categories: form.categories,
      rating: 0,
      numberOfRading: 0
    };

    await onAddBook(newBookData);
  };

  return (
    <div className="add-book-container">
      <h2 className="form-title">Adding a new book</h2>
      <form className="add-book-form">
        {["name", "authorName", "publishYear", "numOfCopies", "numPages", "price", "discountPercentages"].map(key => (
          <div key={key} className="form-group">
            <label className="form-label">{key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1')}:</label>
            <input
              name={key}
              value={form[key]}
              onChange={handleChange}
              type={["publishYear", "numOfCopies", "numPages", "price", "discountPercentages"].includes(key) ? "number" : "text"}
              className="form-input"
            />
          </div>
        ))}
        
        <div className="form-group categories-group">
          <label className="form-label"><b>Categories:</b></label>
          <div className="checkbox-list">
            {generalCategories.map((cat, i) => (
              <label key={i} className="checkbox-label">
                <input
                  type="checkbox"
                  name="categories"
                  value={cat}
                  checked={form.categories.includes(cat)}
                  onChange={handleChange}
                />
                {cat}
              </label>
            ))}
          </div>
        </div>

        <div className="form-group add-category-group">
          <input
            type="text"
            name="newCategoryInput"
            placeholder="Add other category (you can use commas)"
            value={form.newCategoryInput}
            onChange={handleChange}
            onKeyDown={e => {
              if (e.key === 'Enter') {
                e.preventDefault();
                addNewCategory();
              }
            }}
            className="form-input2"
          />
          <button type="button" onClick={addNewCategory} className="add-category-btn">
            Add Category
          </button>
        </div>
      </form>

      <div className="button-group">
        <button onClick={send} className="submit-btn">Add Book</button>
        <button onClick={() => navigate('/Books')} className="back-btn">Back to Books</button>
      </div>
    </div>
  );
}

export default AddBook;



//For client side only
//import React, { useState } from "react";
//import categories from './categories';
//import { useNavigate } from "react-router-dom"; 
//
//function AddBook({ onAddBook }) {
//  const navigate = useNavigate();
//  const [newBook, setNewBook] = useState({
//    name: '',
//    authorName: '',
//    publishYear: '',
//    numOfCopies: 1,
//    numPages: '',
//    price: '',
//    discountPercentages: 0,
//    categories: [],
//    rating: 0,
//    numberOfRating: 0
//  });
//
//  const handleChange = (e) => {
//    const { name, value } = e.target;
//    setNewBook(prev => ({
//      ...prev,
//      [name]:
//        name === 'categories' ?
//          Array.from(e.target.selectedOptions, o => o.value) :
//          value
//    }));
//  };
//
//  const handleSubmit = (e) => {
//    e.preventDefault();
//
//    const finalAuthorName = newBook.authorName.trim() === '' ? "anonymous" : newBook.authorName;
//
//    const preparedBook = {
//      ...newBook,
//      authorName: finalAuthorName, 
//      publishYear: Number(newBook.publishYear),
//      numOfCopies: Number(newBook.numOfCopies),
//      numPages: Number(newBook.numPages),
//      price: Number(newBook.price),
//      discountPercentages: Number(newBook.discountPercentages),
//      categories: newBook.categories
//    };
//    onAddBook(preparedBook);
//    
//    setNewBook({
//      name: '',
//      authorName: '', 
//      publishYear: '',
//      numOfCopies: 1,
//      numPages: '',
//      price: '',
//      discountPercentages: 0,
//      categories: []
//    });
//    navigate("/");
//  };
//
//  const formStyle = {
//    maxWidth: '450px',
//    margin: '40px auto',
//    padding: '20px',
//    border: '1px solid gray',
//    borderRadius: '8px',
//    fontFamily: 'Arial, sans-serif'
//  };
//
//  const rowStyle = {
//    display: 'flex',
//    alignItems: 'center',
//    marginBottom: '15px'
//  };
//
//  const labelStyle = {
//    width: '130px',
//    marginRight: '10px',
//    textAlign: 'right',
//    fontWeight: 'bold'
//  };
//
//  const inputStyle = {
//    flex: 1,
//    padding: '6px 8px',
//    fontSize: '1rem'
//  };
//
//  const selectStyle = {
//    flex: 1,
//    padding: '6px 8px',
//    fontSize: '1rem',
//    height: '120px'  
//  };
//
//  return (
//    <form onSubmit={handleSubmit} style={formStyle}>
//      <h3 style={{ textAlign: 'center', marginBottom: '25px' }}>Add New Book</h3>
//
//      <div style={rowStyle}>
//        <label style={labelStyle} htmlFor="name">Name:</label>
//        <input
//          style={inputStyle}
//          id="name"
//          name="name"
//          value={newBook.name}
//          onChange={handleChange}
//          placeholder="Name"
//          required
//        />
//      </div>
//
//      <div style={rowStyle}>
//        <label style={labelStyle} htmlFor="authorName">Author:</label>
//        <input
//          style={inputStyle}
//          id="authorName"
//          name="authorName"
//          value={newBook.authorName}
//          onChange={handleChange}
//          placeholder="Author"
//        />
//      </div>
//
//      <div style={rowStyle}>
//        <label style={labelStyle} htmlFor="publishYear">Publish Year:</label>
//        <input
//          style={inputStyle}
//          id="publishYear"
//          name="publishYear"
//          type="number"
//          value={newBook.publishYear}
//          onChange={handleChange}
//          placeholder="Publish Year"
//        />
//      </div>
//
//      <div style={rowStyle}>
//        <label style={labelStyle} htmlFor="numOfCopies">Number of Copies:</label>
//        <input
//          style={inputStyle}
//          id="numOfCopies"
//          name="numOfCopies"
//          type="number"
//          min="0"
//          value={newBook.numOfCopies}
//          onChange={handleChange}
//          placeholder="Copies"
//        />
//      </div>
//
//      <div style={rowStyle}>
//        <label style={labelStyle} htmlFor="numPages">Number of Pages:</label>
//        <input
//          style={inputStyle}
//          id="numPages"
//          name="numPages"
//          type="number"
//          min="0"
//          value={newBook.numPages}
//          onChange={handleChange}
//          placeholder="Pages"
//        />
//      </div>
//
//      <div style={rowStyle}>
//        <label style={labelStyle} htmlFor="price">Price:</label>
//        <input
//          style={inputStyle}
//          id="price"
//          name="price"
//          type="number"
//          min="0"
//          step="0.01"
//          value={newBook.price}
//          onChange={handleChange}
//          placeholder="Price"
//        />
//      </div>
//
//      <div style={rowStyle}>
//        <label style={labelStyle} htmlFor="discountPercentages">Discount %:</label>
//        <input
//          style={inputStyle}
//          id="discountPercentages"
//          name="discountPercentages"
//          type="number"
//          min="0"
//          max="100"
//          value={newBook.discountPercentages}
//          onChange={handleChange}
//          placeholder="Discount %"
//        />
//      </div>
//
//      <div style={rowStyle}>
//        <label style={labelStyle} htmlFor="categories">Categories:</label>
//          <div style={{ ...selectStyle, height: 'auto', display: 'flex', flexDirection: 'column' }}>
//            {categories.map((cat, i) => (
//              <label key={i}>
//                <input
//                  type="checkbox"
//                  value={cat}
//                  checked={newBook.categories.includes(cat)}
//                  onChange={(e) => {
//                    const value = e.target.value;
//                    const checked = e.target.checked;
//                    setNewBook(prev => ({
//                      ...prev,
//                      categories: checked
//                        ? [...prev.categories, value]
//                        : prev.categories.filter(c => c !== value)
//                    }));
//                  }}
//                />
//                {cat}
//              </label>
//            ))}
//          </div>
//          
//      </div>
//
//      <div style={{ textAlign: 'center' }}>
//        <button type="submit" style={{ padding: '10px 20px', fontSize: '1rem' }}>Add Book</button>
//      </div>
//    </form>
//  );
//}
//
//export default AddBook;