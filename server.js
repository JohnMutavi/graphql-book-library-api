// server.js - Main Apollo Server setup
import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';
import { typeDefs } from './schema.js';
import { resolvers } from './resolvers.js';

// Create Apollo Server instance
const server = new ApolloServer({
  typeDefs,    // GraphQL schema
  resolvers,   // Resolver functions
});

// Start the server
const { url } = await startStandaloneServer(server, {
  listen: { port: 4000 },
});

console.log(`GraphQL API Server ready at: ${url}`);
console.log(`🔍 Apollo Studio Explorer: ${url}graphql`);
console.log('\n📚 Try these example queries:');
console.log('- Query all books: { books { title author { name } } }');
console.log('- Get book by ID: { book(id: "1") { title publishedYear } }');
console.log('- Search by genre: { booksByGenre(genre: "Fiction") { title } }');
