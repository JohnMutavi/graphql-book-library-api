# 📚 GraphQL Book Library API

A beginner-friendly GraphQL API built with Apollo Server for managing a book library. This project demonstrates modern GraphQL development patterns including queries, mutations, and relationships.

![GraphQL](https://img.shields.io/badge/GraphQL-E10098?style=for-the-badge&logo=graphql&logoColor=white)
![Apollo Server](https://img.shields.io/badge/Apollo%20Server-311C87?style=for-the-badge&logo=apollo-graphql&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)

## ✨ Features

- 🔍 **Query Operations**: Get books, authors, and search by genre
- ✏️ **Mutation Operations**: Add, update, and delete books and authors
- 🔗 **GraphQL Relationships**: Books connected to authors with proper resolvers
- 🚀 **Apollo Studio Explorer**: Interactive API testing interface
- 📖 **Self-documenting**: Auto-generated GraphQL schema documentation
- 💡 **Beginner-friendly**: Comprehensive comments and examples

## 🎯 What You'll Learn

- GraphQL schema design and type definitions
- Apollo Server setup and configuration
- Writing GraphQL resolvers for queries and mutations
- Handling relationships between GraphQL types
- Testing GraphQL APIs with Apollo Studio Explorer
- Modern ES6+ JavaScript and Node.js development

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v16.14 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**
- **Git** - [Download here](https://git-scm.com/)
- A code editor like **VS Code** (recommended)

**Check your versions:**
```bash
node --version  # Should be v16.14+ (v18+ recommended)
npm --version   # Should be 6+
git --version   # Any recent version
```

## 🚀 Quick Start

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/graphql-book-library-api.git
cd graphql-book-library-api
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start the Development Server

```bash
npm start
```

### 4. Open Apollo Studio Explorer

Visit `http://localhost:4000/` in your browser and click **"Query your server"** to access the GraphQL playground.

### 5. Test Your First Query

Copy and paste this query in Apollo Studio Explorer:

```graphql
{
  books {
    title
    author {
      name
      nationality
    }
  }
}
```

Click the **Run** button and you should see book data returned!

## 📁 Project Structure

```
graphql-book-library-api/
├── package.json          # Project dependencies and scripts
├── server.js            # Main Apollo Server setup
├── schema.js            # GraphQL type definitions
├── resolvers.js         # GraphQL resolver functions
├── data.js              # Sample book and author data
├── README.md            # This file
└── .gitignore           # Git ignore rules
```

## 🛠️ API Documentation

### Available Queries

#### Get All Books
```graphql
{
  books {
    id
    title
    publishedYear
    genre
    isbn
    author {
      name
      nationality
      birthYear
    }
  }
}
```

#### Get Single Book
```graphql
{
  book(id: "1") {
    title
    publishedYear
    author {
      name
    }
  }
}
```

#### Search Books by Genre
```graphql
{
  booksByGenre(genre: "Fiction") {
    title
    genre
    author {
      name
    }
  }
}
```

#### Get All Authors
```graphql
{
  authors {
    name
    nationality
    books {
      title
      publishedYear
    }
  }
}
```

### Available Mutations

#### Add New Book
```graphql
mutation {
  addBook(
    title: "The Hobbit"
    authorId: "1"
    publishedYear: 1937
    genre: "Fantasy"
    isbn: "978-0-547-92822-7"
  ) {
    id
    title
    author {
      name
    }
  }
}
```

#### Update Book
```graphql
mutation {
  updateBook(
    id: "1"
    genre: "Classic Fiction"
  ) {
    id
    title
    genre
  }
}
```

#### Add New Author
```graphql
mutation {
  addAuthor(
    name: "J.R.R. Tolkien"
    birthYear: 1892
    nationality: "British"
  ) {
    id
    name
  }
}
```

#### Delete Book
```graphql
mutation {
  deleteBook(id: "1")
}
```

## 🔧 Development

### Available Scripts

```bash
npm start          # Start the server
npm run dev        # Start with nodemon (auto-restart)
```

### Adding New Data

Edit `data.js` to add more books or authors:

```javascript
export const books = [
  // Add your books here
];

export const authors = [
  // Add your authors here  
];
```

### Extending the Schema

1. **Add new types** in `schema.js`
2. **Update resolvers** in `resolvers.js`
3. **Restart the server** to see changes

## 🐛 Troubleshooting

### Common Issues

#### "node: bad option: --watch"
**Solution:** Your Node.js version is too old. Update to v18+ or install nodemon:
```bash
npm install --save-dev nodemon
```
Then update your package.json:
```json
{
  "scripts": {
    "dev": "nodemon server.js"
  }
}
```

#### "SyntaxError: Unexpected token '||='"
**Solution:** Update Node.js to v16.14+ or higher:
- Download from https://nodejs.org/
- Restart terminal after installation
- Run: `rm -rf node_modules package-lock.json && npm install`

#### "Cannot resolve field 'author' on type 'Book'"
**Solution:** Make sure all files are saved and the server is restarted.

#### Apollo Studio doesn't load
**Solution:** 
- Make sure server is running on port 4000
- Try accessing `http://localhost:4000/` directly
- Check browser console for errors

### Getting Help

- **GraphQL Documentation**: https://graphql.org/learn/
- **Apollo Server Docs**: https://www.apollographql.com/docs/apollo-server/
- **Stack Overflow**: Tag your questions with `graphql` and `apollo-server`

## 📚 Sample Data

The API comes with sample data including:

**Books:**
- The Great Gatsby by F. Scott Fitzgerald (1925)
- To Kill a Mockingbird by Harper Lee (1960)  
- 1984 by George Orwell (1949)

**Authors:**
- F. Scott Fitzgerald (American, b. 1896)
- Harper Lee (American, b. 1926)
- George Orwell (British, b. 1903)

## 🎯 Next Steps

### Beginner Enhancements
- [ ] Add more sample books and authors
- [ ] Implement search by author name
- [ ] Add book ratings and reviews
- [ ] Create pagination for large result sets

### Intermediate Enhancements  
- [ ] Connect to a real database (MongoDB/PostgreSQL)
- [ ] Add input validation and error handling
- [ ] Implement authentication with JWT
- [ ] Add automated tests with Jest

### Advanced Enhancements
- [ ] Add GraphQL subscriptions for real-time updates
- [ ] Implement DataLoader for efficient database queries
- [ ] Deploy to production (Vercel, Railway, Heroku)
- [ ] Add comprehensive logging and monitoring

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request. For major changes, please open an issue first to discuss what you would like to change.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Apollo Server](https://www.apollographql.com/) for the excellent GraphQL server
- [GraphQL](https://graphql.org/) for revolutionizing API development
- [Node.js](https://nodejs.org/) for the runtime environment

## 📞 Support

If you have any questions or run into issues:

1. **Check the troubleshooting section** above
2. **Search existing issues** in this repository
3. **Create a new issue** with detailed information about your problem
4. **Include your Node.js version** and operating system

---

**⭐ If this project helped you learn GraphQL, please consider giving it a star!**

Built with ❤️ for learning GraphQL and Apollo Server
