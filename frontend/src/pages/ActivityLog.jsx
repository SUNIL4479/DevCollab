import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import api from '../services/api';

const ActivityLog = () => {
    const { teamId } = useParams();
    const [activities, setActivities] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchActivities();
    }, [teamId]);

    const fetchActivities = async () => {
        try {
            const { data } = await api.get(`/analytics/logs/${teamId}`);
            setActivities(data);
        } catch (error) {
            console.error('Error fetching activities:', error);
        } finally {
            setLoading(false);
        }
    };

    const getActivityIcon = (type) => {
        switch (type) {
            case 'message': return '💬';
            case 'task_created': return '✅';
            case 'task_updated': return '📝';
            case 'task_completed': return '🎉';
            case 'commit': return '📝';
            case 'pr_opened': return '🔀';
            case 'pr_merged': return '✅';
            case 'pr_reviewed': return '👀';
            case 'member_joined': return '👋';
            default: return '📌';
        }
    };

    const getActivityColor = (type) => {
        if (type.startsWith('task')) return 'border-blue-500';
        if (type.startsWith('pr') || type === 'commit') return 'border-green-500';
        if (type === 'message') return 'border-gray-400';
        return 'border-purple-500';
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

    return (
        <div className="flex h-screen">
            <Sidebar teamId={teamId} />
            <div className="flex-1 flex flex-col overflow-hidden">
                <div className="bg-white border-b border-gray-200 p-4 pl-16 md:pl-4">
                    <h1 className="text-2xl font-bold text-gray-900">Activity Log</h1>
                </div>

                <div className="flex-1 overflow-auto p-6">
                    <div className="card max-w-4xl mx-auto">
                        <div className="space-y-4">
                            {activities.length === 0 ? (
                                <p className="text-gray-500 text-center py-8">No activities yet</p>
                            ) : (
                                activities.map((activity) => (
                                    <div
                                        key={activity._id}
                                        className={`border-l-4 ${getActivityColor(activity.type)} pl-4 py-3`}
                                    >
                                        <div className="flex items-start gap-3">
                                            <span className="text-2xl">{getActivityIcon(activity.type)}</span>
                                            <div className="flex-1">
                                                <p className="text-gray-900">{activity.description}</p>
                                                <p className="text-sm text-gray-500 mt-1">
                                                    {new Date(activity.createdAt).toLocaleString()}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ActivityLog;
