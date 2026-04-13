import { Request, Response } from 'express';
import * as authService from '../services/authService';
import { registerSchema, loginSchema } from '../types/auth';

export const handleRegister = async (req: Request, res: Response) => {
  try {
    const data = registerSchema.parse(req.body);
    const user = await authService.registerUser(data.email, data.password, data.name);
    res.status(201).json({ data: { id: user.id, email: user.email }, error: null });
  } catch (error: any) {
    res.status(400).json({ data: null, error: error.message || 'Registration failed' });
  }
};

export const handleLogin = async (req: Request, res: Response) => {
  try {
    const data = loginSchema.parse(req.body);
    const result = await authService.loginUser(data.email, data.password);

    if (!result) {
      return res.status(401).json({ data: null, error: 'Invalid email or password' });
    }

    res.json({ data: result, error: null });
  } catch (error: any) {
    res.status(400).json({ data: null, error: error.message || 'Login failed' });
  }
};
