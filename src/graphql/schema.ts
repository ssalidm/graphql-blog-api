import { gql } from 'graphql-tag';
import { postTypeDefs } from '../modules/post';
import { userTypeDefs } from '../modules/user';

export const typeDefs = gql`
  ${postTypeDefs}
  ${userTypeDefs}
`;