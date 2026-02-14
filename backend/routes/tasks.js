import express from 'express';
import { createTask, getTeamTasks, updateTask, deleteTask } from '../controllers/taskController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.post('/', protect, createTask);
router.get('/team/:teamId', protect, getTeamTasks);
router.put('/:taskId', protect, updateTask);
router.delete('/:taskId', protect, deleteTask);

export default router;
