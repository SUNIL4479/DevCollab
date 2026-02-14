import Message from '../models/Message.js';
import Activity from '../models/Activity.js';

// @desc    Get messages for a team
// @route   GET /api/chat/:teamId
// @access  Private
export const getMessages = async (req, res) => {
    try {
        const messages = await Message.find({ team: req.params.teamId })
            .populate('sender', 'name email githubUsername')
            .sort({ createdAt: 1 })
            .limit(100);

        res.json(messages);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Send a message
// @route   POST /api/chat
// @access  Private
export const sendMessage = async (req, res) => {
    try {
        const { content, team } = req.body;

        const message = await Message.create({
            content,
            sender: req.user._id,
            team,
            type: 'user'
        });

        const populatedMessage = await Message.findById(message._id)
            .populate('sender', 'name email githubUsername');

        // Log activity
        await Activity.create({
            type: 'message',
            user: req.user._id,
            team,
            description: `${req.user.name} sent a message`,
            metadata: { messageId: message._id }
        });

        // Emit socket event
        const io = req.app.get('io');
        io.to(team.toString()).emit('message:new', populatedMessage);

        res.status(201).json(populatedMessage);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};
