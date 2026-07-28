import { AppError } from "@/middleware/errorHandler";
import { OrderService } from "@/services/orderService"
import { NextFunction, Request, Response } from "express"

const orderService = new OrderService();

export class OrderController {
  async createOrder (req: Request, res: Response, next: NextFunction){
    try {
      const { items } = req.body;
      const userId = req.user?.id;
      const order = await orderService.createOrder(Number(userId), items);
      res.status(201).json({
        success: true,
        data: order,
      });
    } catch (error) {
      next(error);
    }
  }

  async getOrdersByUser (req: Request, res: Response, next: NextFunction){
    try {
      const userId = req.user?.id;
      const orders = await orderService.getOrdersByUser(Number(userId)); 
      res.status( 200 ).json({
        success: true,
        data: orders,
      });
    } catch (error) {
      next(error);
    }
  }

  async getOrderById (req: Request, res: Response, next: NextFunction){
    try{
      const userId = req.user?.id;
      const orderId = req.params.orderId;
      const order = await orderService.getOrderById(Number(orderId), Number(userId));
      res.status(200).json({
        success: true,
        data: order,
      });
    } catch (error) {
      next(error);
    }
  }

}