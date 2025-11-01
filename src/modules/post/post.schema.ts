export const postTypeDefs = `#graphql
  type Post {
    id: ID!
    title: String!
    content: String!
    published: Boolean!
    author: User!
    createdAt: String!
    updatedAt: String!
  }

  input CreatePostInput {
    title: String!
    content: String
    published: Boolean
    authorId: ID!
  }

  type Query {
    posts(published: Boolean): [Post!]!
    post(id: ID!): Post
  }

  type Mutation {
    createPost(input: CreatePostInput!): Post!
    publishPost(id: ID!): Post!
  }
`;