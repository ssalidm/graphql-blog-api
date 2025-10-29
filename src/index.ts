import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";
import { readFileSync } from "fs";
import path from "path";
import {
  CreatePostInput,
  CreateUserInput,
  Post,
  Resolvers,
  User,
} from "./models/resolvers";
import { posts, users } from "./data/data";

// Read the schema from the file
const typeDefs = readFileSync(path.join(__dirname, "./schema/schema.graphql"), "utf8");

// Resolvers define how to fetch the types defined in our schema
const resolvers: Resolvers = {
  Query: {
    users: (): User[] => users,
    user: (_: unknown, { id }: { id: String }): User | undefined =>
      users.find((user) => user.id === id),
    posts: (): Post[] => posts,
    post: (_: unknown, { id }: { id: String }): Post | undefined =>
      posts.find((post) => post.id === id),
  },
  Mutation: {
    createUser: (_: unknown, args: { input: CreateUserInput }): User => {
      const user: User = { id: String(users.length + 1), ...args.input };
      users.push(user);
      return user;
    },
    createPost: (_: unknown, args: { input: CreatePostInput }): Post => {
      const post: Post = { id: String(posts.length + 1), ...args.input };
      posts.push(post);
      return post;
    },
  },
  User: {
    posts: (user: User): Post[] =>
      posts.filter((post) => post.authorId === user.id),
  },
  Post: {
    author: (post: Post): User | undefined =>
      users.find((user) => user.id === post.authorId),
  },
};

// The Apollo Server constructor requires two parameters:
// 1. schema definition
// 2. resolvers.
const server = new ApolloServer({
  typeDefs,
  resolvers,
});

// Passing an ApolloServer instance to the `startStandaloneServer` function:
// 1. creates an Express app
// 2. install your ApolloServer instance as middleware
// 3. prepares your app to handle incoming requests
startStandaloneServer(server, {
  listen: { port: 4000 },
}).then(({ url }) => {
  console.log(`🚀  Server ready at: ${url}`);
});
