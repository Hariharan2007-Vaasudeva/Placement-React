import React from 'react';
import { Link } from 'react-router-dom';
import authors from '../data/authors';

const AuthorDetails = ({ authorName }) => {
    const author = authors.find(a => a.name === authorName);

    if (!author) {
        return <h2>Author not found</h2>;
    }

    return (
        <div>
            <h1>{author.name}</h1>
            <h2>Famous Books:</h2>
            <ul>
                {author.famousBooks.map((book, index) => (
                    <li key={index}>{book}</li>
                ))}
            </ul>
            <p><strong>Country:</strong> {author.country}</p>
            <p><strong>Biography:</strong> {author.biography}</p>
            <Link to="/authors">Back to Authors</Link>
        </div>
    );
};

export default AuthorDetails;