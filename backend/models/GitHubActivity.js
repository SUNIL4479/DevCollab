import mongoose from 'mongoose';

const githubActivitySchema = new mongoose.Schema({
    type: {
        type: String,
        enum: ['push', 'pull_request', 'pull_request_review'],
        required: true
    },
    team: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Team',
        required: true
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    githubUser: {
        username: String,
        avatarUrl: String
    },
    repository: {
        name: String,
        fullName: String
    },
    commits: [{
        sha: String,
        message: String,
        author: String,
        url: String
    }],
    pullRequest: {
        number: Number,
        title: String,
        state: String,
        url: String,
        author: String,
        merged: Boolean,
        reviewCount: Number
    },
    review: {
        state: String, // approved, changes_requested, commented
        reviewer: String
    }
}, {
    timestamps: true
});

// Index for efficient querying
githubActivitySchema.index({ team: 1, createdAt: -1 });
githubActivitySchema.index({ 'githubUser.username': 1, team: 1 });

const GitHubActivity = mongoose.model('GitHubActivity', githubActivitySchema);

export default GitHubActivity;
