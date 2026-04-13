import { Request, Response } from 'express';
import * as foodService from '../services/foodService';

export const handleHistory = async (req: Request, res: Response) => {
  // In a real app, we'd get userId from the JWT token
  const userId = req.query.userId as string;
  if (!userId) return res.status(401).json({ data: null, error: 'Unauthorized' });

  try {
    const history = await foodService.getWeeklyHistory(userId);
    res.json({ data: history, error: null });
  } catch (error: any) {
    res.status(500).json({ data: null, error: 'Failed to fetch history' });
  }
};
