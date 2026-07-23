import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Books from './pages/Books';
import BookDetails from './pages/BookDetails';
import Authors from './pages/Authors';
import AuthorDetails from './pages/AuthorDetails';
import About from './pages/About';
import NotFound from './pages/NotFound';

function App() {
    return (
        <Router>
            <div>
                <nav>
                    <Link to="/">Home</Link>
                    <Link to="/books">Books</Link>
                    <Link to="/authors">Authors</Link>
                    <Link to="/about">About</Link>
                </nav>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/books" element={<Books />} />
                    <Route path="/books/atomic-habits" element={<BookDetails />} />
                    <Route path="/books/the-alchemist" element={<BookDetails />} />
                    <Route path="/books/1984" element={<BookDetails />} />
                    <Route path="/books/to-kill-a-mockingbird" element={<BookDetails />} />
                    <Route path="/books/the-great-gatsby" element={<BookDetails />} />
                    <Route path="/books/moby-dick" element={<BookDetails />} />
                    <Route path="/authors" element={<Authors />} />
                    <Route path="/authors/jk-rowling" element={<AuthorDetails />} />
                    <Route path="/authors/stephen-king" element={<AuthorDetails />} />
                    <Route path="/authors/agatha-christie" element={<AuthorDetails />} />
                    <Route path="/about" element={<About />} />
                    <Route path="*" element={<NotFound />} />
                </Routes>
            </div>
        </Router>
    );
}

export default App;