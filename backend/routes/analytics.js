import express from 'express';
import { getTeamAnalytics, getUserStats, getActivityLogs } from '../controllers/analyticsController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/team/:teamId', protect, getTeamAnalytics);
router.get('/user/:userId/team/:teamId', protect, getUserStats);
router.get('/logs/:teamId', protect, getActivityLogs);

export default router;
