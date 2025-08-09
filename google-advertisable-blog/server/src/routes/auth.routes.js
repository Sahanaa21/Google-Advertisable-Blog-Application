import { Router } from 'express';
import { body } from 'express-validator';
import { authenticate } from '../middleware/auth.js';
import { login, register, logout, me } from '../controllers/authController.js';

const router = Router();

router.post(
  '/register',
  [body('name').isLength({ min: 2 }), body('email').isEmail(), body('password').isLength({ min: 6 })],
  register
);

router.post('/login', [body('email').isEmail(), body('password').isLength({ min: 6 })], login);

router.post('/logout', authenticate, logout);

router.get('/me', authenticate, me);

export default router;