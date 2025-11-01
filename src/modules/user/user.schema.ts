export const userTypeDefs = `#graphql
  type User {
    id: ID!
    email: String!
    name: String!
    posts: [Post!]
    createdAt: String!
    updatedAt: String!
  }

  input CreateUserInput {
    email: String!
    name: String!
    password: String!
  }

  type Query {
    users: [User!]!
    user(id: ID!): User
  }

  type Mutation {
    createUser(input: CreateUserInput!): User!
  }
`;