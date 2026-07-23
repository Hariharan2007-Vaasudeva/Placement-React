import React from 'react';
import { Link } from 'react-router-dom';

const About = () => {
    return (
        <div>
            <h1>About Our Bookstore</h1>
            <p>Welcome to our online bookstore! We offer a wide variety of books across different genres.</p>
            <p>Our mission is to provide readers with access to a diverse selection of literature and to promote the love of reading.</p>
            <h2>Links</h2>
            <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/books">Books</Link></li>
            </ul>
        </div>
    );
};

export default About;