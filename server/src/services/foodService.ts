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

export const getWeeklyHistory = async (userId: string) => {
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

  const entries = await prisma.foodEntry.findMany({
    where: {
      userId,
      loggedAt: { gte: sevenDaysAgo },
    },
    include: { food: true },
    orderBy: { loggedAt: 'asc' },
  });

  // Group by day
  const history: Record<string, { calories: number; protein: number; carbs: number; fat: number }> = {};
  entries.forEach((e) => {
    const date = e.loggedAt.toISOString().split('T')[0];
    if (!history[date]) history[date] = { calories: 0, protein: 0, carbs: 0, fat: 0 };
    history[date].calories += (e.food.calories * e.amount) / 100;
    history[date].protein += (e.food.protein * e.amount) / 100;
    history[date].carbs += (e.food.carbs * e.amount) / 100;
    history[date].fat += (e.food.fat * e.amount) / 100;
  });

  return Object.entries(history).map(([date, data]) => ({ date, ...data }));
};

