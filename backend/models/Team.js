import mongoose from 'mongoose';
import crypto from 'crypto';

const teamSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        trim: true
    },
    members: [{
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true
        },
        role: {
            type: String,
            enum: ['Admin', 'Member'],
            default: 'Member'
        },
        joinedAt: {
            type: Date,
            default: Date.now
        }
    }],
    inviteToken: {
        type: String,
        unique: true
    },
    githubRepo: {
        owner: String,
        name: String,
        fullName: String, // e.g., "owner/repo"
        webhookId: String
    }
}, {
    timestamps: true
});

// Generate unique invite token
teamSchema.methods.generateInviteToken = function () {
    this.inviteToken = crypto.randomBytes(16).toString('hex');
    return this.inviteToken;
};

// Check if user is admin
teamSchema.methods.isAdmin = function (userId) {
    const member = this.members.find(m => m.user.toString() === userId.toString());
    return member && member.role === 'Admin';
};

const Team = mongoose.model('Team', teamSchema);

export default Team;
