// schema.js - GraphQL type definitions
export const typeDefs = `
  # Book type definition
  type Book {
    id: ID!
    title: String!
    author: Author!
    publishedYear: Int!
    genre: String!
    isbn: String!
  }

  # Author type definition  
  type Author {
    id: ID!
    name: String!
    birthYear: Int!
    nationality: String!
    books: [Book!]!
  }

  # Root Query type - defines what data clients can fetch
  type Query {
    # Get all books
    books: [Book!]!
    
    # Get a specific book by ID
    book(id: ID!): Book
    
    # Get all authors
    authors: [Author!]!
    
    # Get a specific author by ID
    author(id: ID!): Author
    
    # Search books by genre
    booksByGenre(genre: String!): [Book!]!
  }

  # Root Mutation type - defines how data can be modified
  type Mutation {
    # Add a new book
    addBook(
      title: String!
      authorId: ID!
      publishedYear: Int!
      genre: String!
      isbn: String!
    ): Book!
    
    # Update an existing book
    updateBook(
      id: ID!
      title: String
      publishedYear: Int
      genre: String
      isbn: String
    ): Book
    
    # Delete a book
    deleteBook(id: ID!): Boolean!
    
    # Add a new author
    addAuthor(
      name: String!
      birthYear: Int!
      nationality: String!
    ): Author!
  }
`;
