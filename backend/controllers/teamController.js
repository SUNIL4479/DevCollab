import Team from '../models/Team.js';
import User from '../models/User.js';
import Activity from '../models/Activity.js';

// @desc    Create a team
// @route   POST /api/teams
// @access  Private
export const createTeam = async (req, res) => {
    try {
        const { name, description } = req.body;

        const team = await Team.create({
            name,
            description,
            members: [{
                user: req.user._id,
                role: 'Admin'
            }]
        });

        // Generate invite token
        team.generateInviteToken();
        await team.save();

        // Add team to user
        await User.findByIdAndUpdate(req.user._id, {
            $push: { teams: team._id }
        });

        // Log activity
        await Activity.create({
            type: 'member_joined',
            user: req.user._id,
            team: team._id,
            description: `${req.user.name} created the team`
        });

        res.status(201).json(team);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Get all teams for user
// @route   GET /api/teams
// @access  Private
export const getTeams = async (req, res) => {
    try {
        const teams = await Team.find({
            'members.user': req.user._id
        }).populate('members.user', 'name email githubUsername');

        res.json(teams);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Get team by ID
// @route   GET /api/teams/:teamId
// @access  Private
export const getTeam = async (req, res) => {
    try {
        const team = await Team.findById(req.params.teamId)
            .populate('members.user', 'name email githubUsername');

        if (!team) {
            return res.status(404).json({ message: 'Team not found' });
        }

        // Check if user is a member
        const isMember = team.members.some(m => m.user._id.toString() === req.user._id.toString());
        if (!isMember) {
            return res.status(403).json({ message: 'Access denied' });
        }

        res.json(team);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Generate new invite token
// @route   POST /api/teams/:teamId/invite
// @access  Private (Admin only)
export const generateInvite = async (req, res) => {
    try {
        const team = req.team; // From middleware

        team.generateInviteToken();
        await team.save();

        res.json({ inviteToken: team.inviteToken });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Join team via invite token
// @route   POST /api/teams/join/:inviteToken
// @access  Private
export const joinTeam = async (req, res) => {
    try {
        const team = await Team.findOne({ inviteToken: req.params.inviteToken });

        if (!team) {
            return res.status(404).json({ message: 'Invalid invite link' });
        }

        // Check if already a member
        const isMember = team.members.some(m => m.user.toString() === req.user._id.toString());
        if (isMember) {
            return res.status(400).json({ message: 'Already a member of this team' });
        }

        // Add user to team
        team.members.push({
            user: req.user._id,
            role: 'Member'
        });
        await team.save();

        // Add team to user
        await User.findByIdAndUpdate(req.user._id, {
            $push: { teams: team._id }
        });

        // Log activity
        await Activity.create({
            type: 'member_joined',
            user: req.user._id,
            team: team._id,
            description: `${req.user.name} joined the team`
        });

        res.json(team);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Link GitHub repository to team
// @route   POST /api/teams/:teamId/link-repo
// @access  Private (Admin only)
export const linkRepository = async (req, res) => {
    try {
        const { owner, repo } = req.body;
        const team = req.team; // From middleware

        team.githubRepo = {
            owner,
            name: repo,
            fullName: `${owner}/${repo}`
        };
        await team.save();

        res.json(team);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};
