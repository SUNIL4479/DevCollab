import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import api from '../services/api';

const Analytics = () => {
    const { teamId } = useParams();
    const [analytics, setAnalytics] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchAnalytics();
    }, [teamId]);

    const fetchAnalytics = async () => {
        try {
            const { data } = await api.get(`/analytics/team/${teamId}`);
            setAnalytics(data);
        } catch (error) {
            console.error('Error fetching analytics:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex">
                <Sidebar teamId={teamId} />
                <div className="flex-1 flex items-center justify-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
                </div>
            </div>
        );
    }

    const chartData = analytics?.leaderboard.map(member => ({
        name: member.user?.name || 'Unknown',
        commits: member.commits,
        prs: member.prsOpened,
        tasks: member.tasksCompleted,
        score: member.score
    })) || [];

    return (
        <div className="flex h-screen">
            <Sidebar teamId={teamId} />
            <div className="flex-1 flex flex-col overflow-hidden">
                <div className="bg-white border-b border-gray-200 p-4 pl-16 md:pl-4">
                    <h1 className="text-2xl font-bold text-gray-900">Analytics & Leaderboard</h1>
                </div>

                <div className="flex-1 overflow-auto p-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                        <div className="card">
                            <h3 className="text-sm font-medium text-gray-600 mb-2">Total Commits</h3>
                            <p className="text-3xl font-bold text-primary-600">{analytics?.totalCommits || 0}</p>
                        </div>
                        <div className="card">
                            <h3 className="text-sm font-medium text-gray-600 mb-2">Total Pull Requests</h3>
                            <p className="text-3xl font-bold text-primary-600">{analytics?.totalPRs || 0}</p>
                        </div>
                        <div className="card">
                            <h3 className="text-sm font-medium text-gray-600 mb-2">Completed Tasks</h3>
                            <p className="text-3xl font-bold text-primary-600">{analytics?.totalTasks || 0}</p>
                        </div>
                    </div>

                    <div className="card mb-8">
                        <h2 className="text-xl font-semibold mb-4">Contribution Chart</h2>
                        <ResponsiveContainer width="100%" height={300}>
                            <BarChart data={chartData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="name" />
                                <YAxis />
                                <Tooltip />
                                <Legend />
                                <Bar dataKey="commits" fill="#3b82f6" name="Commits" />
                                <Bar dataKey="prs" fill="#10b981" name="Pull Requests" />
                                <Bar dataKey="tasks" fill="#f59e0b" name="Tasks" />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>

                    <div className="card">
                        <h2 className="text-xl font-semibold mb-4">Leaderboard</h2>
                        <div className="space-y-3">
                            {analytics?.leaderboard.map((member, index) => (
                                <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                                    <div className="flex items-center gap-4">
                                        <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${index === 0 ? 'bg-yellow-400 text-yellow-900' :
                                            index === 1 ? 'bg-gray-300 text-gray-700' :
                                                index === 2 ? 'bg-orange-400 text-orange-900' :
                                                    'bg-gray-200 text-gray-600'
                                            }`}>
                                            {index + 1}
                                        </div>
                                        <div>
                                            <div className="font-medium text-gray-900">{member.user?.name || 'Unknown'}</div>
                                            <div className="text-sm text-gray-600">
                                                {member.commits} commits • {member.prsOpened} PRs • {member.tasksCompleted} tasks
                                            </div>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-2xl font-bold text-primary-600">{member.score}</div>
                                        <div className="text-xs text-gray-500">points</div>
                                    </div>
                                </div>
                            ))}
                            {analytics?.leaderboard.length === 0 && (
                                <p className="text-gray-500 text-center py-8">No data yet</p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Analytics;
