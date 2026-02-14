import GitHubActivity from '../models/GitHubActivity.js';
import Activity from '../models/Activity.js';
import Task from '../models/Task.js';
import User from '../models/User.js';

// @desc    Get team analytics
// @route   GET /api/analytics/team/:teamId
// @access  Private
export const getTeamAnalytics = async (req, res) => {
    try {
        const teamId = req.params.teamId;

        // Get all team members
        const activities = await Activity.find({ team: teamId })
            .populate('user', 'name email githubUsername');

        const githubActivities = await GitHubActivity.find({ team: teamId })
            .populate('user', 'name email githubUsername');

        const tasks = await Task.find({ team: teamId, status: 'Done' });

        // Calculate per-user stats
        const userStats = {};

        // Count commits
        githubActivities.forEach(activity => {
            if (activity.type === 'push' && activity.user) {
                const userId = activity.user._id.toString();
                if (!userStats[userId]) {
                    userStats[userId] = {
                        user: activity.user,
                        commits: 0,
                        prsOpened: 0,
                        prsReviewed: 0,
                        tasksCompleted: 0
                    };
                }
                userStats[userId].commits += activity.commits?.length || 0;
            } else if (activity.type === 'pull_request' && activity.user) {
                const userId = activity.user._id.toString();
                if (!userStats[userId]) {
                    userStats[userId] = {
                        user: activity.user,
                        commits: 0,
                        prsOpened: 0,
                        prsReviewed: 0,
                        tasksCompleted: 0
                    };
                }
                userStats[userId].prsOpened += 1;
            } else if (activity.type === 'pull_request_review' && activity.user) {
                const userId = activity.user._id.toString();
                if (!userStats[userId]) {
                    userStats[userId] = {
                        user: activity.user,
                        commits: 0,
                        prsOpened: 0,
                        prsReviewed: 0,
                        tasksCompleted: 0
                    };
                }
                userStats[userId].prsReviewed += 1;
            }
        });

        // Count completed tasks
        tasks.forEach(task => {
            if (task.assignedTo) {
                const userId = task.assignedTo.toString();
                if (!userStats[userId]) {
                    userStats[userId] = {
                        user: null,
                        commits: 0,
                        prsOpened: 0,
                        prsReviewed: 0,
                        tasksCompleted: 0
                    };
                }
                userStats[userId].tasksCompleted += 1;
            }
        });

        // Calculate contribution scores
        const leaderboard = Object.values(userStats).map(stats => {
            const score = (stats.commits * 2) + (stats.prsOpened * 3) + (stats.tasksCompleted * 2);
            return {
                ...stats,
                score
            };
        }).sort((a, b) => b.score - a.score);

        res.json({
            leaderboard,
            totalCommits: leaderboard.reduce((sum, s) => sum + s.commits, 0),
            totalPRs: leaderboard.reduce((sum, s) => sum + s.prsOpened, 0),
            totalTasks: leaderboard.reduce((sum, s) => sum + s.tasksCompleted, 0)
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Get user contribution stats
// @route   GET /api/analytics/user/:userId/team/:teamId
// @access  Private
export const getUserStats = async (req, res) => {
    try {
        const { userId, teamId } = req.params;

        const githubActivities = await GitHubActivity.find({
            team: teamId,
            user: userId
        });

        const tasks = await Task.find({
            team: teamId,
            assignedTo: userId,
            status: 'Done'
        });

        let commits = 0;
        let prsOpened = 0;
        let prsReviewed = 0;

        githubActivities.forEach(activity => {
            if (activity.type === 'push') {
                commits += activity.commits?.length || 0;
            } else if (activity.type === 'pull_request') {
                prsOpened += 1;
            } else if (activity.type === 'pull_request_review') {
                prsReviewed += 1;
            }
        });

        const score = (commits * 2) + (prsOpened * 3) + (tasks.length * 2);

        res.json({
            commits,
            prsOpened,
            prsReviewed,
            tasksCompleted: tasks.length,
            score
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Get activity logs for a team
// @route   GET /api/analytics/logs/:teamId
// @access  Private
export const getActivityLogs = async (req, res) => {
    try {
        const activities = await Activity.find({ team: req.params.teamId })
            .populate('user', 'name email githubUsername')
            .sort({ createdAt: -1 })
            .limit(100);

        res.json(activities);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};
