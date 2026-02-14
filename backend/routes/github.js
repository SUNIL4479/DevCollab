import express from 'express';
import { webhookHandler, getGitHubActivities } from '../controllers/githubController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.post('/webhook', express.raw({ type: 'application/json' }), webhookHandler);
router.get('/activities/:teamId', protect, getGitHubActivities);

export default router;
