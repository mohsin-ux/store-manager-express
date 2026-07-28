import { prisma } from '@/config/prisma';
import { createOrderSchema } from '@/validations';

import { AppError } from '@/middleware/errorHandler';

// create order with transaction
export class OrderService {
  async createOrder(
    userId: number,
    items: { productId: number; quantity: number }[] = [],
  ) {
    const validated = createOrderSchema.parse({ items });

    const result = prisma.$transaction(async (tx) => {
      let total = 0;
      const orderItems = [];

      for (const item of validated.items) {
        // 1. Find and check if product exists
        const product = await tx.product.findUnique({
          where: { id: item.productId },
        });

        if (!product)
          throw new AppError(`Product ${item.productId} not found`, 404);

        // 2. Check if product has enough stock
        if (product.stock < item.quantity) {
          throw new AppError(
            `Insufficient stock. Available stock: ${product.stock}, Requested: ${item.quantity}`,
            400,
          );
        }

        // 3. Reduce stock
        await tx.product.update({
          where: {
            id: item.productId,
          },
          data: {
            stock: {
              decrement: item.quantity,
            },
          },
        });

        // 4. Calculate total price
        const totalPrice = product.price * item.quantity;
        total += totalPrice;

        // 5. Add order item to list
        orderItems.push({
          productId: item.productId,
          price: totalPrice,
          quantity: item.quantity,
        });
      }

      // 4. Create order
      const newOrder = await tx.order.create({
        data: {
          userId,
          totalPrice: total,
          items: {
            create: orderItems,
          },
        },
        include: {
          items: {
            select: {
              id: true,
              quantity: true,
              price: true,
              product: {
                select: {
                  id: true,
                  name: true,
                  price: true,
                },
              },
            },
          },
        },
      });

      return newOrder;
    });

    return result;
  }
  
  async getOrdersByUser(userId: number) {
    const orders = await prisma.order.findMany({
      where: {
        userId,
      },
      orderBy: {
        createdAt: 'desc',
      },
      include: {
        items: {
          select: {
            id: true,
            quantity: true,
            price: true,
            createdAt: true,
            product: {
              select: {
                id: true,
                name: true,
                price: true,
                createdAt: true,
              },
            },
          },
        },
      },
    });
    return orders;
  }

  async getOrderById(orderId: number, userId: number) {
    const order = prisma.order.findUnique({
      where: {
        id: orderId,
        userId,
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        items: {
          select: {
            id: true,
            quantity: true,
            price: true,
            createdAt: true,
            product: {
              select: {
                id: true,
                name: true,
                price: true,
                createdAt: true,
              },
            },
          },
        },
      },
    });
    if (!order) throw new AppError('Order not found', 404);
    return order;
  }
}
