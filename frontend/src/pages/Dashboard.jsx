import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
    const { user } = useAuth();
    const [teams, setTeams] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        fetchTeams();
    }, []);

    const fetchTeams = async () => {
        try {
            const { data } = await api.get('/teams');
            setTeams(data);
        } catch (error) {
            console.error('Error fetching teams:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex h-screen bg-gray-50">
                <Sidebar />
                <div className="flex-1 flex items-center justify-center">
                    <div className="relative">
                        <div className="w-20 h-20 rounded-full border-4 border-primary-200 border-t-primary-600 animate-spin"></div>
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-12 h-12 rounded-full bg-primary-100"></div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="flex h-screen bg-gray-50 overflow-hidden">
            <Sidebar />
            <div className="flex-1 flex flex-col overflow-y-auto">
                <div className="max-w-7xl w-full mx-auto px-4 py-8 pt-20 md:px-8 md:py-10">

                    {/* Hero Section */}
                    <div className="relative mb-12 p-10 rounded-3xl overflow-hidden shadow-2xl animate-slide-up">
                        <div className="absolute inset-0 bg-gradient-to-br from-primary-600 via-primary-700 to-accent-600"></div>
                        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjEiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-30"></div>
                        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
                        <div className="absolute bottom-0 left-0 w-48 h-48 bg-black/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl"></div>

                        <div className="relative z-10">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-2xl">
                                    👋
                                </div>
                                <div>
                                    <h1 className="text-4xl font-bold text-white">Welcome back, {user?.name}!</h1>
                                    <p className="text-primary-100 text-lg mt-1">
                                        Ready to collaborate? Your workspace is up to date.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10 animate-slide-up animate-delay-100">
                        <div className="group bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-500 hover:-translate-y-2 relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-400/20 to-blue-600/20 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl group-hover:scale-150 transition-transform duration-500"></div>
                            <div className="relative z-10 flex items-center gap-4">
                                <div className="p-4 rounded-xl bg-gradient-to-br from-blue-400 to-blue-600 text-white shadow-lg group-hover:scale-110 transition-transform duration-300">
                                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-sm font-semibold text-gray-500 mb-1">Total Teams</p>
                                    <h3 className="text-3xl font-bold text-gray-900">{teams.length}</h3>
                                </div>
                            </div>
                        </div>

                        <div className="group bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-2xl hover:shadow-purple-500/10 transition-all duration-500 hover:-translate-y-2 relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-400/20 to-purple-600/20 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl group-hover:scale-150 transition-transform duration-500"></div>
                            <div className="relative z-10 flex items-center gap-4">
                                <div className="p-4 rounded-xl bg-gradient-to-br from-purple-400 to-purple-600 text-white shadow-lg group-hover:scale-110 transition-transform duration-300">
                                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-sm font-semibold text-gray-500 mb-1">Active Projects</p>
                                    <h3 className="text-3xl font-bold text-gray-900">{teams.filter(t => t.githubRepo).length}</h3>
                                </div>
                            </div>
                        </div>

                        <div className="group bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-2xl hover:shadow-emerald-500/10 transition-all duration-500 hover:-translate-y-2 relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-emerald-400/20 to-emerald-600/20 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl group-hover:scale-150 transition-transform duration-500"></div>
                            <div className="relative z-10 flex items-center gap-4">
                                <div className="p-4 rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-600 text-white shadow-lg group-hover:scale-110 transition-transform duration-300">
                                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 19v-8.93a2 2 0 01.89-1.664l7-4.666a2 2 0 012.22 0l7 4.666A2 2 0 0121 10.07V19M3 19a2 2 0 002 2h14a2 2 0 002-2M3 19l6.75-4.5M21 19l-6.75-4.5M3 10l6.75 4.5M21 10l-6.75 4.5m0 0l-1.14.76a2 2 0 01-2.22 0l-1.14-.76" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-sm font-semibold text-gray-500 mb-1">Pending Invites</p>
                                    <h3 className="text-3xl font-bold text-gray-900">0</h3>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center justify-between mb-6 animate-slide-up animate-delay-100">
                        <h2 className="text-2xl font-bold text-gray-900">Your Teams</h2>
                        <button
                            onClick={() => navigate('/teams')}
                            className="text-primary-600 font-semibold hover:text-primary-700 transition-colors flex items-center gap-1"
                        >
                            View All <span className="text-xl">→</span>
                        </button>
                    </div>

                    {teams.length === 0 ? (
                        <div className="relative bg-gradient-to-br from-white to-primary-50/30 rounded-3xl p-16 text-center border-2 border-dashed border-primary-200 animate-slide-up animate-delay-200 overflow-hidden">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-primary-400/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
                            <div className="absolute bottom-0 left-0 w-48 h-48 bg-accent-400/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl"></div>

                            <div className="relative z-10">
                                <div className="w-24 h-24 bg-gradient-to-br from-primary-100 to-primary-200 rounded-full flex items-center justify-center mx-auto mb-6 text-5xl shadow-lg">
                                    🚀
                                </div>
                                <h2 className="text-3xl font-bold text-gray-900 mb-3">
                                    Start Your Journey
                                </h2>
                                <p className="text-gray-600 mb-10 max-w-md mx-auto text-lg">
                                    You're not part of any teams yet. Create a new team to start collaborating with others.
                                </p>
                                <button
                                    onClick={() => navigate('/teams')}
                                    className="btn-primary px-10 py-4 text-lg shadow-primary"
                                >
                                    <span className="relative z-10 flex items-center gap-2">
                                        Create First Team
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                                        </svg>
                                    </span>
                                </button>
                            </div>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-slide-up animate-delay-200">
                            {teams.map((team, index) => (
                                <div
                                    key={team._id}
                                    className="group bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-2xl hover:shadow-primary-500/10 transition-all duration-300 cursor-pointer relative overflow-hidden"
                                    onClick={() => navigate(`/chat/${team._id}`)}
                                >
                                    <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-primary-500/5 to-accent-500/5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-500"></div>

                                    <div className="relative z-10">
                                        <div className="flex justify-between items-start mb-4">
                                            <div className="w-12 h-12 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center text-xl font-bold group-hover:bg-primary-600 group-hover:text-white transition-colors duration-300">
                                                {team.name.charAt(0)}
                                            </div>
                                            {team.githubRepo ? (
                                                <span className="px-3 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded-full flex items-center gap-1">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                                                    Linked
                                                </span>
                                            ) : (
                                                <span className="px-3 py-1 bg-red-50 text-red-500 text-xs font-medium rounded-full">
                                                    No Repo
                                                </span>
                                            )}
                                        </div>

                                        <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
                                            {team.name}
                                        </h3>
                                        <p className="text-gray-500 text-sm mb-6 line-clamp-2 min-h-[40px]">
                                            {team.description || 'No description provided for this team.'}
                                        </p>

                                        <div className="flex items-center justify-between border-t border-gray-100 pt-4">
                                            <div className="flex -space-x-2">
                                                {team.members.slice(0, 3).map((member, i) => (
                                                    <div key={i} className="w-8 h-8 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center text-xs font-medium text-gray-600" title={member?.name || 'Member'}>
                                                        {member?.name?.charAt(0) || 'M'}
                                                    </div>
                                                ))}
                                                {team.members.length > 3 && (
                                                    <div className="w-8 h-8 rounded-full bg-gray-100 border-2 border-white flex items-center justify-center text-xs font-medium text-gray-500">
                                                        +{team.members.length - 3}
                                                    </div>
                                                )}
                                            </div>
                                            <span className="text-xs font-semibold text-primary-600 group-hover:translate-x-1 transition-transform">
                                                Open Team →
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            ))}

                            {/* Create New Team Card */}
                            <div
                                onClick={() => navigate('/teams')}
                                className="group border-2 border-dashed border-gray-200 rounded-2xl p-6 flex flex-col items-center justify-center text-center cursor-pointer hover:border-primary-400 hover:bg-primary-50/50 transition-all duration-300"
                            >
                                <div className="w-14 h-14 rounded-full bg-gray-50 group-hover:bg-white flex items-center justify-center text-2xl text-gray-400 group-hover:text-primary-500 mb-3 shadow-sm transition-all">
                                    +
                                </div>
                                <h3 className="text-lg font-bold text-gray-600 group-hover:text-primary-700">Create New Team</h3>
                                <p className="text-xs text-gray-400">Collaborate deeply</p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
