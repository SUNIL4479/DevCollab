import mongoose from 'mongoose';

const activitySchema = new mongoose.Schema({
    type: {
        type: String,
        enum: ['message', 'task_created', 'task_updated', 'task_completed', 'commit', 'pr_opened', 'pr_merged', 'pr_reviewed', 'member_joined'],
        required: true
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    team: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Team',
        required: true
    },
    description: {
        type: String,
        required: true
    },
    metadata: {
        type: mongoose.Schema.Types.Mixed
    }
}, {
    timestamps: true
});

// Index for efficient querying
activitySchema.index({ team: 1, createdAt: -1 });

const Activity = mongoose.model('Activity', activitySchema);

export default Activity;
