# My React Router Bookstore

Welcome to the My React Router Bookstore project! This is a simple online bookstore application built using React Router DOM. The application allows users to navigate through various pages to explore books, authors, and information about the bookstore.

## Project Structure

The project is organized as follows:

```
my-react-router-bookstore
├── src
│   ├── App.jsx                # Main application structure with routing
│   ├── main.jsx               # Entry point of the application
│   ├── data
│   │   ├── books.js           # Array of book objects
│   │   └── authors.js         # Array of author objects
│   └── pages
│       ├── Home.jsx           # Welcome message and navigation links
│       ├── Books.jsx          # List of books with links to details
│       ├── BookDetails.jsx     # Individual book details
│       ├── Authors.jsx        # List of authors with links to details
│       ├── AuthorDetails.jsx   # Individual author details
│       ├── About.jsx          # Information about the bookstore
│       └── NotFound.jsx       # 404 Page Not Found
├── package.json               # npm configuration and dependencies
├── vite.config.js             # Vite configuration file
├── index.html                 # Main HTML file for the application
└── README.md                  # Project documentation
```

## Features

- **Home Page**: A welcoming page with links to Books, Authors, and About sections.
- **Books Page**: Displays a list of books, each linking to its own details page.
- **Individual Book Pages**: Each book page includes title, author, genre, description, and navigation links to previous and next books.
- **Authors Page**: Lists authors with links to their individual pages.
- **Individual Author Pages**: Displays author details including famous books, country, and biography.
- **About Page**: Provides information about the bookstore.
- **404 Page**: Displays a '404 - Page Not Found' message with a link back to the Home page.

## Getting Started

To get started with the project, follow these steps:

1. Clone the repository:
   ```
   git clone <repository-url>
   ```

2. Navigate to the project directory:
   ```
   cd my-react-router-bookstore
   ```

3. Install the dependencies:
   ```
   npm install
   ```

4. Start the development server:
   ```
   npm run dev
   ```

5. Open your browser and go to `http://localhost:3000` to view the application.

## Contributing

Contributions are welcome! If you have suggestions or improvements, feel free to open an issue or submit a pull request.

## License

This project is licensed under the MIT License. See the LICENSE file for more details.