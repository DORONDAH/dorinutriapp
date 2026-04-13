import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const logFood = async (userId: string, foodId: string, amount: number, mealType: string) => {
  return await prisma.foodEntry.create({
    data: {
      userId,
      foodId,
      amount,
      mealType,
    },
    include: {
      food: true,
    },
  });
};

export const getDailyLogs = async (userId: string, date: Date) => {
  const start = new Date(date.setHours(0, 0, 0, 0));
  const end = new Date(date.setHours(23, 59, 59, 999));

  return await prisma.foodEntry.findMany({
    where: {
      userId,
      loggedAt: {
        gte: start,
        lte: end,
      },
    },
    include: {
      food: true,
    },
  });
};
