import React from 'react';
import { Link } from 'react-router-dom';
import authorsData from '../data/authors';

const Authors = () => {
    return (
        <div>
            <h1>Authors</h1>
            <ul>
                {authorsData.map((author) => (
                    <li key={author.name}>
                        <Link to={`/authors/${author.name.replace(/\s+/g, '-').toLowerCase()}`}>
                            {author.name}
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Authors;