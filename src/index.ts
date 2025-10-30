import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";
import { readFileSync } from "fs";
import path from "path";
import {
    Comment,
  CreatePostInput,
  CreateUserInput,
  Post,
  Resolvers,
  User,
} from "./models/resolvers";
import { posts, users } from "./data/data";

// Read the schema from the file
const typeDefs = readFileSync(
  path.join(__dirname, "./schema/schema.graphql"),
  "utf8"
);

// Resolvers define how to fetch the types defined in our schema
const resolvers: Resolvers = {
  Query: {
    users: () => users,
    user: (_, args) => users.find((user) => user.id === args.id),
    posts: () => posts,
    post: (_, args) => posts.find((post) => post.id === args.id),
  },
  Mutation: {
    createUser: (_, args) => {
      const user: User = { id: String(users.length + 1), ...args.input };
      users.push(user);
      return user;
    },
    createPost: (_, args) => {
      const post: Post = { id: String(posts.length + 1), ...args.input };
      posts.push(post);
      return post;
    },
    // createComment: (_, args) => {
    //     const comment: Comment = { id:  }
    // },
  },
  User: {
    posts: (user) => posts.filter((post) => post.authorId === user.id),
  },
  Post: {
    author: (post) => users.find((user) => user.id === post.authorId),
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
