import { Context } from "../../app/context";
import { PostService } from "./post.service";


export const postResolvers = {
  Query: {
    posts: async (_: unknown, args: { published?: boolean }, ctx: Context) => 
      new PostService(ctx.prisma).getPosts(args.published),

    post: (_: unknown, args: { id: string }, ctx: Context) =>
      new PostService(ctx.prisma).getPost(args.id),
  },

  Mutation: {
    createPost: (_: unknown, args: any, ctx: Context) =>
      new PostService(ctx.prisma).createPost(args.input),

    publishPost: (_: unknown, args: { id: string }, ctx: Context) =>
      new PostService(ctx.prisma).publishPost(args.id),
  },
};
