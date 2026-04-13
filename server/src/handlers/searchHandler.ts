import { Request, Response } from 'express';
import * as offService from '../services/offService';

export const handleSearch = async (req: Request, res: Response) => {
  const { q } = req.query;
  if (!q || typeof q !== 'string') {
    return res.status(400).json({ data: null, error: 'Query parameter "q" is required' });
  }

  try {
    const products = await offService.searchFood(q);
    res.json({ data: products, error: null });
  } catch (error: any) {
export const handleBarcode = async (req: Request, res: Response) => {
  const { code } = req.params;
  try {
    const product = await offService.getProductByBarcode(code);
    if (!product) return res.status(404).json({ data: null, error: 'Product not found' });
    res.json({ data: product, error: null });
  } catch (error: any) {
    res.status(500).json({ data: null, error: 'Failed to fetch barcode data' });
  }
};

