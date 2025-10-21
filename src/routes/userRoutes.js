import express from 'express';
import userController from '../controllers/userController.js';

const router = express.Router();

// single endpoint for all users
router.get('/all-users', userController.getAllUsers);

export default router;
