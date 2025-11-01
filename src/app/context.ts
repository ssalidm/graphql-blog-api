import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export type Context = {
  prisma: PrismaClient;
  userId?: String | null;
};

export async function createContext(): Promise<Context> {
  // Later: extract JWT user ID here
  return { prisma };
}
