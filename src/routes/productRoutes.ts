import { Router } from 'express';
import { ProductController } from '@/controllers/productController.js';
import { authenticate } from '@/middleware/auth.js';
import { admin } from '@/middleware/admin';

const router = Router();
const productController = new ProductController();

router.post('/', authenticate, admin, productController.createProduct);
router.put('/:id', authenticate, admin, productController.editProduct);
router.delete('/:id', authenticate, admin, productController.deleteProduct);
router.get('/:id', authenticate, productController.getProductById);
router.get('/', authenticate, productController.getAllProducts);

export default router;