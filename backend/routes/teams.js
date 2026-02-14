import express from 'express';
import { createTeam, getTeams, getTeam, generateInvite, joinTeam, linkRepository } from '../controllers/teamController.js';
import { protect } from '../middleware/auth.js';
import { checkTeamAdmin, checkTeamMember } from '../middleware/roleCheck.js';

const router = express.Router();

router.post('/', protect, createTeam);
router.get('/', protect, getTeams);
router.get('/:teamId', protect, getTeam);
router.post('/:teamId/invite', protect, checkTeamAdmin, generateInvite);
router.post('/join/:inviteToken', protect, joinTeam);
router.post('/:teamId/link-repo', protect, checkTeamMember, linkRepository);

export default router;
