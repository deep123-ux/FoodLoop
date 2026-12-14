import express from 'express';
import { protect } from '../middleware/authMiddleware.js';
import {
  registerUser,
  loginUser
} from '../controllers/authController.js';

const router = express.Router();

// Registration
router.post('/register', registerUser);

// Login
router.post('/login', loginUser);
// Test protected route
router.get('/me', protect, (req, res) => {
  res.status(200).json({
    success: true,
    message: 'You are authenticated!',
    user: req.user
  });
});
export default router;