import { z } from 'zod';

//======== User/Auth Validation Schemas ================
export const registerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.email('Invalid email format'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  isAdmin: z.boolean().optional(),
});

export const loginSchema = z.object({
  email: z.email('Invalid email format'),
  password: z.string().min(1, 'Password is required'),
});

//======== Product Validation Schemas ================
export const createProductSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  price: z.number().positive('Price must be positive'),
  stock: z.number().int().nonnegative('Stock must be positive'),
});

export const updateProductSchema = z.object({
  name: z.string().min(1).optional(),
  price: z.number().positive('Price must be positive').optional(),
  stock: z.number().int().nonnegative('Stock must be positive').optional(),
});

//======== Order Validation Schemas ================
export const createOrderSchema = z.object({
items: z.array(
  z.object({
    productId: z.number().int().positive('Product ID must be positive'),
    quantity: z.number().int().positive('Quantity must be positive'),
  })).min(1, 'At least one product is required')
});
