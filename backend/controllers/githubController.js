import crypto from 'crypto';
import Team from '../models/Team.js';
import User from '../models/User.js';
import GitHubActivity from '../models/GitHubActivity.js';
import Activity from '../models/Activity.js';
import Message from '../models/Message.js';

// Verify GitHub webhook signature
const verifySignature = (payload, signature) => {
    const hmac = crypto.createHmac('sha256', process.env.GITHUB_WEBHOOK_SECRET);
    const digest = 'sha256=' + hmac.update(payload).digest('hex');
    return crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(digest));
};

// @desc    GitHub webhook receiver
// @route   POST /api/github/webhook
// @access  Public (but verified)
export const webhookHandler = async (req, res) => {
    try {
        const signature = req.headers['x-hub-signature-256'];
        const event = req.headers['x-github-event'];

        // Verify signature
        const payload = JSON.stringify(req.body);
        if (!verifySignature(payload, signature)) {
            return res.status(401).json({ message: 'Invalid signature' });
        }

        const data = req.body;
        const repoFullName = data.repository?.full_name;

        // Find team with this repository
        const team = await Team.findOne({ 'githubRepo.fullName': repoFullName });
        if (!team) {
            return res.status(404).json({ message: 'Team not found for this repository' });
        }

        const io = req.app.get('io');

        // Handle different event types
        if (event === 'push') {
            await handlePushEvent(data, team, io);
        } else if (event === 'pull_request') {
            await handlePullRequestEvent(data, team, io);
        } else if (event === 'pull_request_review') {
            await handlePullRequestReviewEvent(data, team, io);
        }

        res.status(200).json({ message: 'Webhook processed' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Handle push events (commits)
const handlePushEvent = async (data, team, io) => {
    const commits = data.commits || [];
    const pusher = data.pusher?.name;

    // Find user by GitHub username
    const user = await User.findOne({ githubUsername: pusher });

    // Store GitHub activity
    const githubActivity = await GitHubActivity.create({
        type: 'push',
        team: team._id,
        user: user?._id,
        githubUser: {
            username: pusher,
            avatarUrl: data.sender?.avatar_url
        },
        repository: {
            name: data.repository.name,
            fullName: data.repository.full_name
        },
        commits: commits.map(c => ({
            sha: c.id,
            message: c.message,
            author: c.author.name,
            url: c.url
        }))
    });

    // Log activity
    if (user) {
        await Activity.create({
            type: 'commit',
            user: user._id,
            team: team._id,
            description: `${pusher} pushed ${commits.length} commit(s)`,
            metadata: { githubActivityId: githubActivity._id, commitCount: commits.length }
        });
    }

    // Send chat notification
    const commitMessages = commits.map(c => c.message).join(', ');
    const message = await Message.create({
        content: `🔔 ${pusher} pushed ${commits.length} commit(s): ${commitMessages.substring(0, 100)}`,
        sender: user?._id || team.members[0].user,
        team: team._id,
        type: 'github'
    });

    const populatedMessage = await Message.findById(message._id)
        .populate('sender', 'name email githubUsername');

    // Emit real-time events
    io.to(team._id.toString()).emit('github:activity', githubActivity);
    io.to(team._id.toString()).emit('message:new', populatedMessage);
};

// Handle pull request events
const handlePullRequestEvent = async (data, team, io) => {
    const pr = data.pull_request;
    const action = data.action; // opened, closed, etc.
    const prAuthor = pr.user.login;

    const user = await User.findOne({ githubUsername: prAuthor });

    const githubActivity = await GitHubActivity.create({
        type: 'pull_request',
        team: team._id,
        user: user?._id,
        githubUser: {
            username: prAuthor,
            avatarUrl: pr.user.avatar_url
        },
        repository: {
            name: data.repository.name,
            fullName: data.repository.full_name
        },
        pullRequest: {
            number: pr.number,
            title: pr.title,
            state: pr.state,
            url: pr.html_url,
            author: prAuthor,
            merged: pr.merged || false,
            reviewCount: pr.requested_reviewers?.length || 0
        }
    });

    // Log activity
    if (user && action === 'opened') {
        await Activity.create({
            type: 'pr_opened',
            user: user._id,
            team: team._id,
            description: `${prAuthor} opened PR #${pr.number}: ${pr.title}`,
            metadata: { githubActivityId: githubActivity._id, prNumber: pr.number }
        });
    } else if (user && action === 'closed' && pr.merged) {
        await Activity.create({
            type: 'pr_merged',
            user: user._id,
            team: team._id,
            description: `${prAuthor} merged PR #${pr.number}: ${pr.title}`,
            metadata: { githubActivityId: githubActivity._id, prNumber: pr.number }
        });
    }

    // Send chat notification
    let notificationText = '';
    if (action === 'opened') {
        notificationText = `🔔 ${prAuthor} opened PR #${pr.number}: ${pr.title}`;
    } else if (action === 'closed' && pr.merged) {
        notificationText = `🔔 ${prAuthor} merged PR #${pr.number}: ${pr.title}`;
    }

    if (notificationText) {
        const message = await Message.create({
            content: notificationText,
            sender: user?._id || team.members[0].user,
            team: team._id,
            type: 'github'
        });

        const populatedMessage = await Message.findById(message._id)
            .populate('sender', 'name email githubUsername');

        io.to(team._id.toString()).emit('github:activity', githubActivity);
        io.to(team._id.toString()).emit('message:new', populatedMessage);
    }
};

// Handle pull request review events
const handlePullRequestReviewEvent = async (data, team, io) => {
    const review = data.review;
    const pr = data.pull_request;
    const reviewer = review.user.login;

    const user = await User.findOne({ githubUsername: reviewer });

    const githubActivity = await GitHubActivity.create({
        type: 'pull_request_review',
        team: team._id,
        user: user?._id,
        githubUser: {
            username: reviewer,
            avatarUrl: review.user.avatar_url
        },
        repository: {
            name: data.repository.name,
            fullName: data.repository.full_name
        },
        pullRequest: {
            number: pr.number,
            title: pr.title,
            state: pr.state,
            url: pr.html_url,
            author: pr.user.login
        },
        review: {
            state: review.state,
            reviewer: reviewer
        }
    });

    // Log activity
    if (user) {
        await Activity.create({
            type: 'pr_reviewed',
            user: user._id,
            team: team._id,
            description: `${reviewer} reviewed PR #${pr.number}`,
            metadata: { githubActivityId: githubActivity._id, prNumber: pr.number, reviewState: review.state }
        });
    }

    // Send chat notification
    const message = await Message.create({
        content: `🔔 ${reviewer} reviewed PR #${pr.number}: ${review.state}`,
        sender: user?._id || team.members[0].user,
        team: team._id,
        type: 'github'
    });

    const populatedMessage = await Message.findById(message._id)
        .populate('sender', 'name email githubUsername');

    io.to(team._id.toString()).emit('github:activity', githubActivity);
    io.to(team._id.toString()).emit('message:new', populatedMessage);
};

// @desc    Get GitHub activities for a team
// @route   GET /api/github/activities/:teamId
// @access  Private
export const getGitHubActivities = async (req, res) => {
    try {
        const activities = await GitHubActivity.find({ team: req.params.teamId })
            .populate('user', 'name email githubUsername')
            .sort({ createdAt: -1 })
            .limit(50);

        res.json(activities);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};
