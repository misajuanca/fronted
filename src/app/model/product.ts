import { Category } from './category';
import { Family } from './family';
import { Laboratory } from './laboratory';

export interface Product {
  id_product: number;
  name: string;
  description: string;
  expired: string;
  presentation: string;
  stock: number;
  unit_price: number;
  category: Category;
  family: Family;
  laboratory: Laboratory;
}