import React from 'react';
import { Link } from 'react-router-dom';
import booksData from '../data/books';

const Books = () => {
    return (
        <div>
            <h1>Books</h1>
            <ul>
                {booksData.map((book) => (
                    <li key={book.title}>
                        <Link to={`/books/${book.title.toLowerCase().replace(/ /g, '-')}`}>
                            {book.title}
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Books;