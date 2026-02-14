import { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import api from '../services/api';

const Teams = () => {
    const [teams, setTeams] = useState([]);
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [showInviteModal, setShowInviteModal] = useState(false);
    const [selectedTeam, setSelectedTeam] = useState(null);
    const [newTeam, setNewTeam] = useState({ name: '', description: '' });
    const [inviteToken, setInviteToken] = useState('');
    const [joinToken, setJoinToken] = useState('');
    const [loading, setLoading] = useState(true);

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

    const handleCreateTeam = async (e) => {
        e.preventDefault();
        try {
            await api.post('/teams', newTeam);
            setNewTeam({ name: '', description: '' });
            setShowCreateModal(false);
            fetchTeams();
        } catch (error) {
            console.error('Error creating team:', error);
        }
    };

    const handleGenerateInvite = async (teamId) => {
        try {
            const { data } = await api.post(`/teams/${teamId}/invite`);
            setInviteToken(data.inviteToken);
            setSelectedTeam(teamId);
            setShowInviteModal(true);
        } catch (error) {
            console.error('Error generating invite:', error);
        }
    };

    const handleJoinTeam = async (e) => {
        e.preventDefault();
        try {
            await api.post(`/teams/join/${joinToken}`);
            setJoinToken('');
            fetchTeams();
            alert('Safely joined the team!');
        } catch (error) {
            console.error('Error joining team:', error);
            alert(error.response?.data?.message || 'Failed to join team');
        }
    };

    const copyInviteLink = () => {
        const link = `${window.location.origin}/teams?invite=${inviteToken}`;
        navigator.clipboard.writeText(link);
        alert('Invite link copied!');
    };

    return (
        <div className="flex h-screen bg-gray-50 overflow-hidden">
            <Sidebar />
            <div className="flex-1 flex flex-col overflow-y-auto">
                <div className="max-w-7xl mx-auto px-4 py-8 pt-20 md:px-8 md:py-10 w-full">
                    {/* Header Section */}
                    <div className="relative mb-10 p-8 rounded-3xl overflow-hidden shadow-lg animate-fade-in">
                        <div className="absolute inset-0 bg-gradient-to-br from-primary-600 via-primary-700 to-accent-600"></div>
                        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjEiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-30"></div>

                        <div className="relative z-10 flex justify-between items-center">
                            <div>
                                <h1 className="text-4xl font-bold text-white mb-2 flex items-center gap-3">
                                    <span className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-2xl">
                                        👥
                                    </span>
                                    My Teams
                                </h1>
                                <p className="text-primary-100 text-lg">Manage your workspaces and collaborations</p>
                            </div>
                            <button
                                onClick={() => setShowCreateModal(true)}
                                className="bg-white text-primary-600 px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex items-center gap-2"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                                </svg>
                                Create New Team
                            </button>
                        </div>
                    </div>

                    <div className="bg-white rounded-2xl p-8 mb-10 shadow-sm border border-gray-100 animate-slide-up">
                        <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                            <span className="w-8 h-8 rounded-lg bg-green-100 text-green-600 flex items-center justify-center text-sm">🔑</span>
                            Join Existing Team
                        </h2>
                        <form onSubmit={handleJoinTeam} className="flex gap-4">
                            <div className="flex-1">
                                <input
                                    type="text"
                                    value={joinToken}
                                    onChange={(e) => setJoinToken(e.target.value)}
                                    placeholder="Paste invite token here..."
                                    className="input-field bg-gray-50 border-gray-200 focus:bg-white"
                                />
                            </div>
                            <button type="submit" className="btn-secondary whitespace-nowrap px-8">
                                Join Team
                            </button>
                        </form>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-slide-up animate-delay-100">
                        {loading ? (
                            [...Array(3)].map((_, i) => (
                                <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-64 animate-pulse">
                                    <div className="h-6 w-1/3 bg-gray-200 rounded mb-4"></div>
                                    <div className="h-4 w-full bg-gray-100 rounded mb-2"></div>
                                    <div className="h-4 w-2/3 bg-gray-100 rounded"></div>
                                </div>
                            ))
                        ) : teams.length === 0 ? (
                            <div className="col-span-full text-center py-20 bg-white rounded-3xl border border-dashed border-gray-200">
                                <div className="text-6xl mb-4">🌪️</div>
                                <h3 className="text-xl font-bold text-gray-900 mb-2">No Teams Found</h3>
                                <p className="text-gray-500">You haven't joined or created any teams yet.</p>
                            </div>
                        ) : (
                            teams.map((team) => (
                                <div key={team._id} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-xl hover:shadow-primary-500/5 transition-all duration-300 group flex flex-col justify-between h-full">
                                    <div>
                                        <div className="flex justify-between items-start mb-4">
                                            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-50 to-white border border-primary-100 text-primary-600 flex items-center justify-center text-xl font-bold shadow-sm group-hover:bg-primary-600 group-hover:text-white transition-colors duration-300">
                                                {team.name.charAt(0)}
                                            </div>
                                            <div className="px-3 py-1 bg-gray-50 text-gray-600 text-xs font-medium rounded-full border border-gray-200">
                                                {team.role || 'Member'}
                                            </div>
                                        </div>

                                        <h3 className="text-xl font-bold text-gray-900 mb-2">{team.name}</h3>
                                        <p className="text-gray-500 text-sm mb-6 line-clamp-2">
                                            {team.description || 'Collaborative workspace'}
                                        </p>

                                        <div className="flex -space-x-2 mb-6">
                                            {team.members.slice(0, 5).map((member, i) => (
                                                <div key={i} className="w-8 h-8 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center text-xs font-semibold text-gray-600" title={member?.name || 'Member'}>
                                                    {member?.name?.charAt(0) || 'M'}
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <button
                                        onClick={() => handleGenerateInvite(team._id)}
                                        className="w-full py-2.5 rounded-xl border border-gray-200 text-gray-600 font-medium hover:bg-primary-50 hover:text-primary-700 hover:border-primary-200 transition-colors flex items-center justify-center gap-2"
                                    >
                                        <span className="text-lg">🔗</span> Invite Members
                                    </button>
                                </div>
                            ))
                        )}
                    </div>

                    {/* Create Team Modal */}
                    {showCreateModal && (
                        <div className="fixed inset-0 bg-gray-900/70 backdrop-blur-md flex items-center justify-center z-50 animate-fade-in p-4">
                            <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl animate-scale-in relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-primary-400/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl"></div>

                                <div className="relative z-10">
                                    <div className="flex items-center gap-3 mb-6">
                                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-600 to-accent-600 flex items-center justify-center text-white text-xl shadow-lg">
                                            ✨
                                        </div>
                                        <h2 className="text-2xl font-bold text-gray-900">Create New Team</h2>
                                    </div>

                                    <form onSubmit={handleCreateTeam} className="space-y-5">
                                        <div>
                                            <label className="block text-sm font-semibold text-gray-700 mb-2">Team Name</label>
                                            <input
                                                type="text"
                                                value={newTeam.name}
                                                onChange={(e) => setNewTeam({ ...newTeam, name: e.target.value })}
                                                className="input-field"
                                                placeholder="e.g. Dream Team"
                                                required
                                                autoFocus
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-semibold text-gray-700 mb-2">Description</label>
                                            <textarea
                                                value={newTeam.description}
                                                onChange={(e) => setNewTeam({ ...newTeam, description: e.target.value })}
                                                className="input-field min-h-[100px] resize-none"
                                                placeholder="What's this team about?"
                                            />
                                        </div>
                                        <div className="flex gap-3 pt-2">
                                            <button
                                                type="button"
                                                onClick={() => setShowCreateModal(false)}
                                                className="flex-1 btn-secondary"
                                            >
                                                Cancel
                                            </button>
                                            <button type="submit" className="flex-1 btn-primary">
                                                <span className="relative z-10">Create Team</span>
                                            </button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Invite Modal */}
                    {showInviteModal && (
                        <div className="fixed inset-0 bg-gray-900/70 backdrop-blur-md flex items-center justify-center z-50 animate-fade-in p-4">
                            <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl animate-scale-in text-center relative overflow-hidden">
                                <div className="absolute top-0 left-0 w-32 h-32 bg-accent-400/10 rounded-full -translate-y-1/2 -translate-x-1/2 blur-2xl"></div>

                                <div className="relative z-10">
                                    <div className="w-16 h-16 bg-gradient-to-br from-primary-100 to-primary-200 text-primary-600 rounded-full flex items-center justify-center mx-auto mb-6 text-3xl shadow-lg">
                                        📬
                                    </div>
                                    <h2 className="text-2xl font-bold mb-2 text-gray-900">Invite Members</h2>
                                    <p className="text-gray-600 mb-6">Share this unique token with your team members to let them join.</p>

                                    <div className="bg-gradient-to-br from-gray-50 to-gray-100 border-2 border-gray-200 p-4 rounded-xl mb-6 font-mono text-sm break-all text-gray-700 shadow-inner">
                                        {inviteToken}
                                    </div>

                                    <div className="flex gap-3">
                                        <button onClick={copyInviteLink} className="flex-1 btn-primary">
                                            <span className="relative z-10 flex items-center justify-center gap-2">
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                                                </svg>
                                                Copy Link
                                            </span>
                                        </button>
                                        <button
                                            onClick={() => setShowInviteModal(false)}
                                            className="btn-secondary px-6"
                                        >
                                            Done
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Teams;
