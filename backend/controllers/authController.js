import jwt from 'jsonwebtoken';
import axios from 'axios';
import User from '../models/User.js';

// Generate JWT token
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: '30d'
    });
};

// @desc    Register new user
// @route   POST /api/auth/signup
// @access  Public
export const signup = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // Check if user exists
        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ message: 'User already exists' });
        }

        // Create user
        const user = await User.create({
            name,
            email,
            password
        });

        if (user) {
            res.status(201).json({
                _id: user._id,
                name: user.name,
                email: user.email,
                token: generateToken(user._id)
            });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Check for user
        const user = await User.findOne({ email });

        if (user && (await user.matchPassword(password))) {
            res.json({
                _id: user._id,
                name: user.name,
                email: user.email,
                githubUsername: user.githubUsername,
                token: generateToken(user._id)
            });
        } else {
            res.status(401).json({ message: 'Invalid email or password' });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    GitHub OAuth - Redirect to GitHub
// @route   GET /api/auth/github
// @access  Public
export const githubAuth = (req, res) => {
    const githubAuthUrl = `https://github.com/login/oauth/authorize?client_id=${process.env.GITHUB_CLIENT_ID}&scope=repo,user`;
    res.redirect(githubAuthUrl);
};

// @desc    GitHub OAuth - Callback
// @route   GET /api/auth/github/callback
// @access  Public
export const githubCallback = async (req, res) => {
    try {
        const { code } = req.query;

        // Exchange code for access token
        const tokenResponse = await axios.post(
            'https://github.com/login/oauth/access_token',
            {
                client_id: process.env.GITHUB_CLIENT_ID,
                client_secret: process.env.GITHUB_CLIENT_SECRET,
                code
            },
            {
                headers: { Accept: 'application/json' }
            }
        );

        const accessToken = tokenResponse.data.access_token;

        // Get user info from GitHub
        const userResponse = await axios.get('https://api.github.com/user', {
            headers: { Authorization: `Bearer ${accessToken}` }
        });

        const githubUser = userResponse.data;

        // Find or create user
        let user = await User.findOne({ githubId: githubUser.id.toString() });

        if (!user) {
            // Check if user with this email exists
            user = await User.findOne({ email: githubUser.email });

            if (user) {
                // Link GitHub account to existing user
                user.githubId = githubUser.id.toString();
                user.githubAccessToken = accessToken;
                user.githubUsername = githubUser.login;
                await user.save();
            } else {
                // Create new user
                user = await User.create({
                    name: githubUser.name || githubUser.login,
                    email: githubUser.email,
                    githubId: githubUser.id.toString(),
                    githubAccessToken: accessToken,
                    githubUsername: githubUser.login
                });
            }
        } else {
            // Update access token
            user.githubAccessToken = accessToken;
            await user.save();
        }

        // Redirect to frontend with token
        const token = generateToken(user._id);
        res.redirect(`${process.env.FRONTEND_URL}/auth/callback?token=${token}`);
    } catch (error) {
        console.error(error);
        res.redirect(`${process.env.FRONTEND_URL}/login?error=github_auth_failed`);
    }
};

// @desc    Get current user
// @route   GET /api/auth/me
// @access  Private
export const getMe = async (req, res) => {
    res.json(req.user);
};
