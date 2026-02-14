import express from 'express';
import { signup, login, githubAuth, githubCallback, getMe } from '../controllers/authController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.post('/signup', signup);
router.post('/login', login);
router.get('/github', githubAuth);
router.get('/github/callback', githubCallback);
router.get('/me', protect, getMe);

export default router;
