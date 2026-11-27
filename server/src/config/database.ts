import { PrismaClient, Prisma } from "@prisma/client";

const prisma = new PrismaClient();

export const connectDatabase = async (): Promise<void> => {
  await prisma.$connect();
  console.log("PostgreSQL connected successfully");
};

export const closeDatabase = async (): Promise<void> => {
  await prisma.$disconnect();
};

// export default {prisma};
export default prisma;
