import { Post, User } from "../models/resolvers";

export const users: User[] = [
  { id: "1", name: "John Doe", email: "john@example.com" },
  { id: "2", name: "Jane Smith", email: "jane@example.com" },
];

export const posts: Post[] = [
  {
    id: "1",
    title: "First Post",
    content: "This is the first post",
    authorId: "1",
    comments: [],
  },
  {
    id: "2",
    title: "Second Post",
    content: "This is the second post",
    authorId: "2",
    comments: [],
  },
];
