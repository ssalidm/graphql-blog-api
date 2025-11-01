import { Post, PrismaClient } from "@prisma/client";
import { CreatePostInput } from "../../types";


export class PostService {
  constructor(private prisma: PrismaClient) { }

  getPosts(published?: boolean): Promise<Post[]> {
    const where = published === undefined ? {} : { published };
    return this.prisma.post.findMany({ where, include: { author: true } });
  }

  getPost(id: string): Promise<Post | null> {
    return this.prisma.post.findUnique({ where: { id }, include: { author: true } });
  }

  createPost(input: CreatePostInput): Promise<Post> {
    return this.prisma.post.create({ data: input, include: { author: true } });
  }

  publishPost(id: string): Promise<Post> {
    return this.prisma.post.update({ where: { id }, data: { published: true }, include: { author: true } });
  }
}
