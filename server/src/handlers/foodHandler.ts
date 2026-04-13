import { z } from 'zod';
import { Request, Response, NextFunction } from 'express';

export const logFoodSchema = z.object({
  foodId: z.string().cuid(),
  amount: z.number().positive(),
  mealType: z.enum(['BREAKFAST', 'LUNCH', 'DINNER', 'SNACK']),
});

export const validateLogFood = (req: Request, res: Response, next: NextFunction) => {
  try {
    logFoodSchema.parse(req.body);
    next();
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ data: null, error: error.errors });
    }
    next(error);
  }
};
