//Importing the nessary modules
import express from 'express';
import { createUser, loginUser, getAllUsers, getUserById, updateUser, deleteUser } from '../controller/userController.js';
import { authenticateToken } from '../middleware/auth.js';  

const router = express.Router();

//route
router.get('/', getAllUsers);
router.get('/:id', getUserById);
router.post('/register', createUser);
router.post('/login', loginUser);
router.put('/:id', updateUser);
router.delete('/:id', deleteUser);

export default router;
