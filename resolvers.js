// resolvers.js - Functions that fetch/modify data
import { books, authors } from './data.js';

// Helper function to generate unique IDs
const generateId = () => Date.now().toString();

export const resolvers = {
  // Query resolvers - handle data fetching
  Query: {
    // Get all books
    books: () => books,
    
    // Get single book by ID
    book: (parent, { id }) => books.find(book => book.id === id),
    
    // Get all authors  
    authors: () => authors,
    
    // Get single author by ID
    author: (parent, { id }) => authors.find(author => author.id === id),
    
    // Filter books by genre
    booksByGenre: (parent, { genre }) => 
      books.filter(book => book.genre.toLowerCase().includes(genre.toLowerCase()))
  },

  // Mutation resolvers - handle data modification
  Mutation: {
    // Add new book
    addBook: (parent, { title, authorId, publishedYear, genre, isbn }) => {
      const newBook = {
        id: generateId(),
        title,
        authorId, 
        publishedYear,
        genre,
        isbn
      };
      books.push(newBook);
      return newBook;
    },

    // Update existing book
    updateBook: (parent, { id, ...updates }) => {
      const bookIndex = books.findIndex(book => book.id === id);
      if (bookIndex === -1) return null;
      
      books[bookIndex] = { ...books[bookIndex], ...updates };
      return books[bookIndex];
    },

    // Delete book
    deleteBook: (parent, { id }) => {
      const bookIndex = books.findIndex(book => book.id === id);
      if (bookIndex === -1) return false;
      
      books.splice(bookIndex, 1);
      return true;
    },

    // Add new author
    addAuthor: (parent, { name, birthYear, nationality }) => {
      const newAuthor = {
        id: generateId(),
        name,
        birthYear,
        nationality
      };
      authors.push(newAuthor);
      return newAuthor;
    }
  },

  // Field resolvers - resolve relationships between types
  Book: {
    // Resolve author field for each book
    author: (book) => authors.find(author => author.id === book.authorId)
  },

  Author: {
    // Resolve books field for each author
    books: (author) => books.filter(book => book.authorId === author.id)
  }
};
