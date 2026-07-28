import { createProductSchema, updateProductSchema } from '@/validations/index.js';
import { prisma } from '@/config/prisma.js';
import { AppError } from '@/middleware/errorHandler.js';

export class ProductService {
  async createProduct(data: any) {
    const validated = createProductSchema.parse(data);

    const existingProduct = await prisma.product.findFirst({
      where: { name: validated.name },
    });

    if (existingProduct) {
      throw new AppError('Product already exists', 409);
    }

    const createProduct = await prisma.product.create({
      data: {
        name: validated.name,
        price: validated.price,
        stock: validated.stock,
      },
      select: {
        id: true,
        name: true,
        price: true,
        stock: true,
      },
    });

    return createProduct;
  }

  async editProduct(id: number | string, data: any) {
    const validated = updateProductSchema.parse(data);

    const existingProduct = await prisma.product.findUnique({
      where: { id: Number(id) },
    });

    if (!existingProduct) {
      throw new AppError('Product not found', 404);
    }

    const updatedProduct = await prisma.product.update({
      where: { id: Number(id) },
      data: validated,
      select: {
        id: true,
        name: true,
        price: true,
        stock: true,
      },
    });

    return updatedProduct;
  }

  async deleteProduct(id: number) {
    const existingProduct = await prisma.product.findUnique({
      where: { id: Number(id) },
    });

    if (!existingProduct) {
      throw new AppError('Product not found', 404);
    }

    await prisma.product.delete({
      where: { id: Number(id) },
    });
    
    return { message: 'Product deleted successfully' };
  }

  async getProductById(id: number) {
    const existingProduct = await prisma.product.findUnique({
      where: { id: Number(id) },
    });

    if (!existingProduct) {
      throw new AppError('Product not found', 404);
    }

    return existingProduct;
  }

  async getAllProducts() {
    const products = await prisma.product.findMany(
      {
        orderBy: {
          createdAt: 'asc',
        },
      }
    );

    if (!products.length) {
      throw new AppError('No products found', 404);
    }

    return products;
  }
}