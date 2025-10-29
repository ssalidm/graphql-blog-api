export interface User {
  id: String;
  name: String;
  email: String;
}

export interface Post {
  id: String;
  title: String;
  content: String;
  authorId: String;
  comments?: Comment[];
}

export interface Comment {
  id: String;
  text: String;
  author: User;
  post: Post;
}

export interface CreateUserInput {
  name: String;
  email: String;
}

export interface CreatePostInput {
  title: String;
  content: String;
  authorId: String;
}

export interface QueryResolvers {
  // Users
  users: () => User[];
  user: (_: unknown, args: { id: String }) => User | undefined;

  // Posts
  posts: () => Post[];
  post: (_: unknown, args: { id: String }) => Post | undefined;
}

export interface MutationResolvers {
  createUser: (_: unknown, args: { input: CreateUserInput }) => User;
  createPost: (_: unknown, args: { input: CreatePostInput }) => Post;
}

export interface Resolvers {
  [key: string]: any; // Add index signature to make it compatible with IResolvers
  Query: QueryResolvers;
  Mutation: MutationResolvers;
}
