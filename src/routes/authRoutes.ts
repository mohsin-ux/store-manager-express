import { Router } from 'express';
import { AuthController } from '@/controllers/authController.js';
import { authenticate } from '@/middleware/auth.js';  

const router = Router();
const authController = new AuthController();

// Public routes
router.post('/register', authController.register);
router.post('/login', authController.login);
router.post('/refresh-token', authController.refreshToken);
router.delete('/:id', authenticate, authController.deleteUser);

// Protected route (requires JWT)
router.get('/me', authenticate, authController.getMe);

export default router;
  