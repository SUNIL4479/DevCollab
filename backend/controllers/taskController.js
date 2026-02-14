import Task from '../models/Task.js';
import Activity from '../models/Activity.js';

// @desc    Create a task
// @route   POST /api/tasks
// @access  Private
export const createTask = async (req, res) => {
    try {
        const { title, description, team, assignedTo, priority, dueDate } = req.body;

        const task = await Task.create({
            title,
            description,
            team,
            assignedTo,
            priority,
            dueDate,
            createdBy: req.user._id
        });

        const populatedTask = await Task.findById(task._id)
            .populate('assignedTo', 'name email')
            .populate('createdBy', 'name email');

        // Log activity
        await Activity.create({
            type: 'task_created',
            user: req.user._id,
            team,
            description: `${req.user.name} created task: ${title}`,
            metadata: { taskId: task._id }
        });

        // Emit socket event
        const io = req.app.get('io');
        io.to(team.toString()).emit('task:created', populatedTask);

        res.status(201).json(populatedTask);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Get tasks for a team
// @route   GET /api/tasks/team/:teamId
// @access  Private
export const getTeamTasks = async (req, res) => {
    try {
        const tasks = await Task.find({ team: req.params.teamId })
            .populate('assignedTo', 'name email')
            .populate('createdBy', 'name email')
            .sort({ createdAt: -1 });

        res.json(tasks);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Update task
// @route   PUT /api/tasks/:taskId
// @access  Private
export const updateTask = async (req, res) => {
    try {
        const { title, description, status, assignedTo, priority, dueDate } = req.body;

        const task = await Task.findById(req.params.taskId);

        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }

        const oldStatus = task.status;

        // Update fields
        if (title) task.title = title;
        if (description) task.description = description;
        if (status) task.status = status;
        if (assignedTo !== undefined) task.assignedTo = assignedTo;
        if (priority) task.priority = priority;
        if (dueDate !== undefined) task.dueDate = dueDate;

        await task.save();

        const populatedTask = await Task.findById(task._id)
            .populate('assignedTo', 'name email')
            .populate('createdBy', 'name email');

        // Log activity
        let activityType = 'task_updated';
        let activityDesc = `${req.user.name} updated task: ${task.title}`;

        if (status === 'Done' && oldStatus !== 'Done') {
            activityType = 'task_completed';
            activityDesc = `${req.user.name} completed task: ${task.title}`;
        }

        await Activity.create({
            type: activityType,
            user: req.user._id,
            team: task.team,
            description: activityDesc,
            metadata: { taskId: task._id, oldStatus, newStatus: status }
        });

        // Emit socket event
        const io = req.app.get('io');
        io.to(task.team.toString()).emit('task:updated', populatedTask);

        res.json(populatedTask);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Delete task
// @route   DELETE /api/tasks/:taskId
// @access  Private
export const deleteTask = async (req, res) => {
    try {
        const task = await Task.findById(req.params.taskId);

        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }

        await task.deleteOne();

        // Emit socket event
        const io = req.app.get('io');
        io.to(task.team.toString()).emit('task:deleted', { taskId: task._id });

        res.json({ message: 'Task deleted' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};
