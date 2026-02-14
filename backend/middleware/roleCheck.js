import Team from '../models/Team.js';

export const checkTeamAdmin = async (req, res, next) => {
    try {
        const team = await Team.findById(req.params.teamId || req.body.team);

        if (!team) {
            return res.status(404).json({ message: 'Team not found' });
        }

        if (!team.isAdmin(req.user._id)) {
            return res.status(403).json({ message: 'Access denied. Admin only.' });
        }

        req.team = team;
        next();
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

export const checkTeamMember = async (req, res, next) => {
    try {
        const team = await Team.findById(req.params.teamId || req.body.team);

        if (!team) {
            return res.status(404).json({ message: 'Team not found' });
        }

        const isMember = team.members.some(m => m.user.toString() === req.user._id.toString());

        if (!isMember) {
            return res.status(403).json({ message: 'Access denied. Team member only.' });
        }

        req.team = team;
        next();
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};
