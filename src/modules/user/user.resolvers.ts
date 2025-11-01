import { Context } from '../../app/context';
import { UserService } from './user.service';

export const userResolvers = {
  Query: {
    users: (_: unknown, __: unknown, ctx: Context) => new UserService(ctx.prisma).getUsers(),
    user: (_: unknown, args: { id: string }, ctx: Context) => new UserService(ctx.prisma).getUser(args.id),
  },
  Mutation: {
    createUser: (_: unknown, args: { input: any }, ctx: Context) =>
      new UserService(ctx.prisma).createUser(args.input),
  },
};
