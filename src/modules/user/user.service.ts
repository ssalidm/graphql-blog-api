import { PrismaClient, User } from '@prisma/client';

export class UserService {
  constructor(private prisma: PrismaClient) {}

  getUsers(): Promise<User[]> {
    return this.prisma.user.findMany({ include: { posts: true } });
  }

  getUser(id: string): Promise<User | null> {
    return this.prisma.user.findUnique({ where: { id }, include: { posts: true } });
  }

  createUser(input: { email: string; name: string; password: string }): Promise<User> {
    return this.prisma.user.create({ data: input });
  }
}
