import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { useSocket } from '../context/SocketContext';
import api from '../services/api';

const Tasks = () => {
    const { teamId } = useParams();
    const { socket, joinTeam } = useSocket();
    const [tasks, setTasks] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [editingTask, setEditingTask] = useState(null);
    const [newTask, setNewTask] = useState({ title: '', description: '', status: 'Todo', priority: 'Medium' });

    useEffect(() => {
        fetchTasks();
        if (socket) {
            joinTeam(teamId);

            socket.on('task:created', (task) => {
                setTasks((prev) => [...prev, task]);
            });

            socket.on('task:updated', (task) => {
                setTasks((prev) => prev.map((t) => (t._id === task._id ? task : t)));
            });

            socket.on('task:deleted', ({ taskId }) => {
                setTasks((prev) => prev.filter((t) => t._id !== taskId));
            });

            return () => {
                socket.off('task:created');
                socket.off('task:updated');
                socket.off('task:deleted');
            };
        }
    }, [teamId, socket]);

    const fetchTasks = async () => {
        try {
            const { data } = await api.get(`/tasks/team/${teamId}`);
            setTasks(data);
        } catch (error) {
            console.error('Error fetching tasks:', error);
        }
    };

    const handleCreateTask = async (e) => {
        e.preventDefault();
        try {
            await api.post('/tasks', { ...newTask, team: teamId });
            setNewTask({ title: '', description: '', status: 'Todo', priority: 'Medium' });
            setShowModal(false);
        } catch (error) {
            console.error('Error creating task:', error);
        }
    };

    const handleUpdateStatus = async (taskId, newStatus) => {
        try {
            await api.put(`/tasks/${taskId}`, { status: newStatus });
        } catch (error) {
            console.error('Error updating task:', error);
        }
    };

    const handleDeleteTask = async (taskId) => {
        if (window.confirm('Are you sure you want to delete this task?')) {
            try {
                await api.delete(`/tasks/${taskId}`);
            } catch (error) {
                console.error('Error deleting task:', error);
            }
        }
    };

    const getTasksByStatus = (status) => tasks.filter((t) => t.status === status);

    const TaskColumn = ({ status, tasks }) => (
        <div className="bg-gray-100 rounded-lg p-4">
            <h3 className="font-semibold text-gray-900 mb-4">{status}</h3>
            <div className="space-y-3">
                {tasks.map((task) => (
                    <div key={task._id} className="bg-white rounded-lg p-4 shadow-sm">
                        <div className="flex justify-between items-start mb-2">
                            <h4 className="font-medium text-gray-900">{task.title}</h4>
                            <button
                                onClick={() => handleDeleteTask(task._id)}
                                className="text-red-500 hover:text-red-700"
                            >
                                ×
                            </button>
                        </div>
                        <p className="text-sm text-gray-600 mb-3">{task.description}</p>
                        <div className="flex items-center justify-between">
                            <span className={`text-xs px-2 py-1 rounded ${task.priority === 'High' ? 'bg-red-100 text-red-700' :
                                task.priority === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                                    'bg-green-100 text-green-700'
                                }`}>
                                {task.priority}
                            </span>
                            <select
                                value={task.status}
                                onChange={(e) => handleUpdateStatus(task._id, e.target.value)}
                                className="text-xs border border-gray-300 rounded px-2 py-1"
                            >
                                <option value="Todo">Todo</option>
                                <option value="In Progress">In Progress</option>
                                <option value="Done">Done</option>
                            </select>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );

    return (
        <div className="flex h-screen">
            <Sidebar teamId={teamId} />
            <div className="flex-1 flex flex-col overflow-hidden">
                <div className="bg-white border-b border-gray-200 p-4 pl-16 md:pl-4 flex justify-between items-center">
                    <h1 className="text-2xl font-bold text-gray-900">Tasks</h1>
                    <button onClick={() => setShowModal(true)} className="btn-primary">
                        New Task
                    </button>
                </div>

                <div className="flex-1 overflow-auto p-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <TaskColumn status="Todo" tasks={getTasksByStatus('Todo')} />
                        <TaskColumn status="In Progress" tasks={getTasksByStatus('In Progress')} />
                        <TaskColumn status="Done" tasks={getTasksByStatus('Done')} />
                    </div>
                </div>

                {showModal && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                        <div className="card max-w-md w-full">
                            <h2 className="text-2xl font-bold mb-4">Create Task</h2>
                            <form onSubmit={handleCreateTask} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Title</label>
                                    <input
                                        type="text"
                                        value={newTask.title}
                                        onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                                        className="input-field"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Description</label>
                                    <textarea
                                        value={newTask.description}
                                        onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
                                        className="input-field"
                                        rows="3"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Priority</label>
                                    <select
                                        value={newTask.priority}
                                        onChange={(e) => setNewTask({ ...newTask, priority: e.target.value })}
                                        className="input-field"
                                    >
                                        <option value="Low">Low</option>
                                        <option value="Medium">Medium</option>
                                        <option value="High">High</option>
                                    </select>
                                </div>
                                <div className="flex gap-2">
                                    <button type="submit" className="btn-primary flex-1">Create</button>
                                    <button
                                        type="button"
                                        onClick={() => setShowModal(false)}
                                        className="btn-secondary flex-1"
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Tasks;
