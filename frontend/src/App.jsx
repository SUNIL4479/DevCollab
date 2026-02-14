import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { SocketProvider } from './context/SocketContext';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Signup from './pages/Signup';
import AuthCallback from './pages/AuthCallback';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Teams from './pages/Teams';
import Chat from './pages/Chat';
import Tasks from './pages/Tasks';
import GitHub from './pages/GitHub';
import Analytics from './pages/Analytics';
import ActivityLog from './pages/ActivityLog';

function App() {
    return (
        <BrowserRouter>
            <AuthProvider>
                <SocketProvider>
                    <Routes>
                        <Route path="/login" element={<Login />} />
                        <Route path="/signup" element={<Signup />} />
                        <Route path="/auth/callback" element={<AuthCallback />} />

                        <Route path="/dashboard" element={
                            <ProtectedRoute>
                                <Dashboard />
                            </ProtectedRoute>
                        } />

                        <Route path="/teams" element={
                            <ProtectedRoute>
                                <Teams />
                            </ProtectedRoute>
                        } />

                        <Route path="/chat/:teamId" element={
                            <ProtectedRoute>
                                <Chat />
                            </ProtectedRoute>
                        } />

                        <Route path="/tasks/:teamId" element={
                            <ProtectedRoute>
                                <Tasks />
                            </ProtectedRoute>
                        } />

                        <Route path="/github/:teamId" element={
                            <ProtectedRoute>
                                <GitHub />
                            </ProtectedRoute>
                        } />

                        <Route path="/analytics/:teamId" element={
                            <ProtectedRoute>
                                <Analytics />
                            </ProtectedRoute>
                        } />

                        <Route path="/activity/:teamId" element={
                            <ProtectedRoute>
                                <ActivityLog />
                            </ProtectedRoute>
                        } />

                        <Route path="/" element={<Home />} />
                    </Routes>
                </SocketProvider>
            </AuthProvider>
        </BrowserRouter>
    );
}

export default App;
