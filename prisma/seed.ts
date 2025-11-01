import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const main = async () => {
  const alice = await prisma.user.upsert({
    where: { email: 'alice@example.com' },
    update: {},
    create: {
      email: 'alice@example.com',
      name: 'Alice Smith',
      password: 'password123'  // dev only - hash in prod
    },
  });

  await prisma.post.create({
    data: {
      title: 'Hello World',
      content: 'This is my first post',
      published: true,
      authorId: alice.id
    }
  });
};

main()
  .catch(e => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());