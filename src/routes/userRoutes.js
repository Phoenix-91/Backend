import express from 'express';
import { registerUser, loginUser, getAllUsers, getUserById } from '../controller/userController.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// Public routes
router.post('/register', registerUser);
router.post('/login', loginUser);

// Protected routes (require authentication)
router.get('/', authenticateToken, getAllUsers);
router.get('/:id', authenticateToken, getUserById);

export default router;
