import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";
import { typeDefs } from '../graphql/schema';
import { resolvers } from '../graphql/resolvers';
import { createContext } from "./context";
import { ENV } from "../config";

export async function startServer() {
  const server = new ApolloServer({ typeDefs, resolvers });

  const { url } = await startStandaloneServer(server, {
    listen: { port: parseInt(ENV.PORT) },
    context: async () => createContext(),
  });

  console.log();
  console.log(`🚀 Server ready at ${url}`);
  console.log(`📊 Environment: ${ENV.NODE_ENV}`);
  console.log(`💾 Database: SQLite`);
  console.log(`🔍 GraphQL Playground: ${url}`);
}
