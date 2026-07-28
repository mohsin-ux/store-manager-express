import { Router } from "express";
import { OrderController } from "@/controllers/orderController";
import { authenticate } from "@/middleware/auth";

const router = Router();
const orderController = new OrderController();

router.post('/create-order', authenticate, orderController.createOrder);
router.get('/get-my-orders', authenticate, orderController.getOrdersByUser);
router.get('/get-order/:orderId', authenticate, orderController.getOrderById);

export default router;