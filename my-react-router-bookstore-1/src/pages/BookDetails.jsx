import React from 'react';
import { Link } from 'react-router-dom';
import booksData from '../data/books';

const BookDetails = ({ match }) => {
    const bookTitle = match.params.title.replace('-', ' ');
    const book = booksData.find(b => b.title === bookTitle);

    if (!book) {
        return <h2>Book not found</h2>;
    }

    const currentIndex = booksData.indexOf(book);
    const previousBook = currentIndex > 0 ? booksData[currentIndex - 1] : null;
    const nextBook = currentIndex < booksData.length - 1 ? booksData[currentIndex + 1] : null;

    return (
        <div>
            <h1>{book.title}</h1>
            <h2>Author: {book.author}</h2>
            <h3>Genre: {book.genre}</h3>
            <p>{book.description}</p>
            <Link to="/books">Back to Books</Link>
            <div>
                {previousBook && <Link to={`/books/${previousBook.title.replace(' ', '-')}`}>Previous: {previousBook.title}</Link>}
                {nextBook && <Link to={`/books/${nextBook.title.replace(' ', '-')}`}>Next: {nextBook.title}</Link>}
            </div>
        </div>
    );
};

export default BookDetails;