# DevCollab+ 🚀

A production-ready full-stack MERN application for real-time team collaboration with GitHub integration. Built with React, Node.js, Express, MongoDB, and Socket.io.

## ✨ Features

### 🔐 Authentication & Authorization
- JWT-based authentication with bcrypt password hashing
- GitHub OAuth integration
- Role-based access control (Admin/Member)
- Protected routes on frontend and backend

### 👥 Team Management
- Create and manage teams
- Invite members via unique invite links
- Role-based permissions for admin actions
- View team members and their contributions

### 💬 Real-Time Chat
- Team-based chat using Socket.io
- Online/offline status indicators
- Message timestamps
- Real-time message delivery
- GitHub activity notifications in chat

### ✅ Task Management
- Kanban-style task board (Todo/In Progress/Done)
- Create, assign, update, and delete tasks
- Priority levels (Low/Medium/High)
- Real-time task updates across all team members

### 🔗 GitHub Integration
- GitHub OAuth for account connection
- Link GitHub repositories to teams
- Webhook support for:
  - Push events (commits)
  - Pull request events
  - Pull request review events
- Secure webhook signature verification
- Real-time GitHub activity notifications

### 📊 Analytics & Performance Tracking
- Per-user contribution tracking:
  - Number of commits
  - Pull requests opened
  - Pull requests reviewed
  - Tasks completed
- Contribution score calculation: `(commits × 2) + (PRs × 3) + (tasks × 2)`
- Interactive charts using Recharts
- Team leaderboard

### 📋 Activity Logs
- Comprehensive activity timeline
- Track all major actions:
  - Messages sent
  - Tasks created/updated/completed
  - Commits pushed
  - PRs opened/merged/reviewed
  - Team member joins

## 🛠️ Tech Stack

**Frontend:**
- React 18
- Vite
- Tailwind CSS
- Socket.io Client
- Recharts
- React Router DOM
- Axios

**Backend:**
- Node.js
- Express
- MongoDB with Mongoose
- Socket.io
- JWT & bcryptjs
- GitHub OAuth & Webhooks

## 📦 Installation

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or MongoDB Atlas)
- GitHub account (for OAuth and webhooks)

### 1. Clone the Repository
```bash
git clone <repository-url>
cd CollabCut
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory:

```env
PORT=5000
NODE_ENV=development

# MongoDB
MONGODB_URI=mongodb://localhost:27017/devcollab

# JWT Secret (change this!)
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production

# GitHub OAuth
GITHUB_CLIENT_ID=your_github_client_id
GITHUB_CLIENT_SECRET=your_github_client_secret
GITHUB_CALLBACK_URL=http://localhost:5000/api/auth/github/callback

# GitHub Webhook
GITHUB_WEBHOOK_SECRET=your_webhook_secret

# Frontend URL
FRONTEND_URL=http://localhost:5173
```

### 3. Frontend Setup

```bash
cd ../frontend
npm install
```

### 4. GitHub OAuth Setup

1. Go to [GitHub Developer Settings](https://github.com/settings/developers)
2. Click "New OAuth App"
3. Fill in the details:
   - **Application name:** DevCollab+ (or your choice)
   - **Homepage URL:** `http://localhost:5173`
   - **Authorization callback URL:** `http://localhost:5000/api/auth/github/callback`
4. Click "Register application"
5. Copy the **Client ID** and **Client Secret** to your `.env` file

### 5. Start MongoDB

Make sure MongoDB is running:

```bash
# If using local MongoDB
mongod

# Or use MongoDB Atlas connection string in .env
```

### 6. Run the Application

**Terminal 1 - Backend:**
```bash
cd backend
npm start
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

The application will be available at:
- Frontend: http://localhost:5173
- Backend: http://localhost:5000

## 🔧 GitHub Webhook Configuration

After linking a repository to your team:

1. Go to your GitHub repository
2. Navigate to **Settings** → **Webhooks** → **Add webhook**
3. Configure the webhook:
   - **Payload URL:** `http://your-server-url/api/github/webhook`
   - **Content type:** `application/json`
   - **Secret:** Use the same value as `GITHUB_WEBHOOK_SECRET` in your `.env`
   - **Events:** Select individual events:
     - ✅ Pushes
     - ✅ Pull requests
     - ✅ Pull request reviews
4. Click "Add webhook"

**Note:** For local development, you'll need to expose your local server using a tool like [ngrok](https://ngrok.com/):

```bash
ngrok http 5000
# Use the ngrok URL for the webhook payload URL
```

## 📱 Usage

### Getting Started

1. **Sign Up:** Create an account or sign in with GitHub
2. **Create a Team:** Go to Teams and create your first team
3. **Invite Members:** Generate an invite link and share with your team
4. **Link GitHub Repo:** Connect your GitHub repository (admin only)
5. **Configure Webhook:** Set up the GitHub webhook as described above
6. **Start Collaborating:** Use chat, tasks, and track your team's progress!

### Key Workflows

**Creating Tasks:**
1. Navigate to Tasks page
2. Click "New Task"
3. Fill in title, description, and priority
4. Tasks appear in real-time for all team members

**Tracking Contributions:**
1. Go to Analytics page
2. View team leaderboard
3. See individual contribution metrics
4. Monitor commit, PR, and task completion stats

**Monitoring Activity:**
1. Visit Activity Log page
2. See chronological timeline of all team actions
3. Filter by activity type

## 🏗️ Project Structure

```
CollabCut/
├── backend/
│   ├── config/
│   │   └── db.js                 # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js     # Authentication logic
│   │   ├── teamController.js     # Team management
│   │   ├── taskController.js     # Task CRUD
│   │   ├── chatController.js     # Chat functionality
│   │   ├── githubController.js   # GitHub webhooks
│   │   └── analyticsController.js # Analytics & stats
│   ├── middleware/
│   │   ├── auth.js               # JWT authentication
│   │   └── roleCheck.js          # Role-based access
│   ├── models/
│   │   ├── User.js               # User schema
│   │   ├── Team.js               # Team schema
│   │   ├── Task.js               # Task schema
│   │   ├── Message.js            # Message schema
│   │   ├── Activity.js           # Activity log schema
│   │   └── GitHubActivity.js     # GitHub events schema
│   ├── routes/
│   │   ├── auth.js               # Auth routes
│   │   ├── teams.js              # Team routes
│   │   ├── tasks.js              # Task routes
│   │   ├── chat.js               # Chat routes
│   │   ├── github.js             # GitHub routes
│   │   └── analytics.js          # Analytics routes
│   ├── utils/
│   │   ├── socketHandler.js      # Socket.io handlers
│   │   └── contributionScore.js  # Score calculation
│   ├── .env.example              # Environment template
│   ├── package.json
│   └── server.js                 # Main server file
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── ProtectedRoute.jsx
    │   │   └── Sidebar.jsx
    │   ├── context/
    │   │   ├── AuthContext.jsx   # Auth state management
    │   │   └── SocketContext.jsx # Socket.io context
    │   ├── pages/
    │   │   ├── Login.jsx
    │   │   ├── Signup.jsx
    │   │   ├── AuthCallback.jsx
    │   │   ├── Dashboard.jsx
    │   │   ├── Teams.jsx
    │   │   ├── Chat.jsx
    │   │   ├── Tasks.jsx
    │   │   ├── GitHub.jsx
    │   │   ├── Analytics.jsx
    │   │   └── ActivityLog.jsx
    │   ├── services/
    │   │   └── api.js            # Axios instance
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── index.html
    ├── package.json
    ├── vite.config.js
    └── tailwind.config.js
```

## 🔒 Security Features

- Password hashing with bcrypt
- JWT token-based authentication
- Secure webhook signature verification (HMAC SHA-256)
- Protected API routes
- Role-based access control
- CORS configuration
- Environment variable protection

## 🚀 Deployment

### Backend Deployment (Example: Heroku)

```bash
# Install Heroku CLI and login
heroku login

# Create app
heroku create devcollab-backend

# Set environment variables
heroku config:set MONGODB_URI=your_mongodb_atlas_uri
heroku config:set JWT_SECRET=your_jwt_secret
heroku config:set GITHUB_CLIENT_ID=your_client_id
heroku config:set GITHUB_CLIENT_SECRET=your_client_secret
heroku config:set GITHUB_WEBHOOK_SECRET=your_webhook_secret
heroku config:set FRONTEND_URL=your_frontend_url

# Deploy
git subtree push --prefix backend heroku main
```

### Frontend Deployment (Example: Vercel)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
cd frontend
vercel

# Update API base URL in src/services/api.js to your backend URL
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Author

Built with ❤️ for team collaboration

## 🙏 Acknowledgments

- GitHub API for webhook integration
- Socket.io for real-time features
- Recharts for beautiful analytics charts
- Tailwind CSS for rapid UI development
