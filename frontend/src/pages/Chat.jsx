import { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { useSocket } from '../context/SocketContext';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const Chat = () => {
    const { teamId } = useParams();
    const { socket, joinTeam, setOnline } = useSocket();
    const { user } = useAuth();
    const [messages, setMessages] = useState([]);
    const [newMessage, setNewMessage] = useState('');
    const [loading, setLoading] = useState(true);
    const messagesEndRef = useRef(null);

    useEffect(() => {
        fetchMessages();
        if (socket) {
            joinTeam(teamId);
            setOnline(teamId);

            socket.on('message:new', (message) => {
                setMessages((prev) => [...prev, message]);
            });

            return () => {
                socket.off('message:new');
            };
        }
    }, [teamId, socket]);

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const fetchMessages = async () => {
        try {
            const { data } = await api.get(`/chat/${teamId}`);
            setMessages(data);
        } catch (error) {
            console.error('Error fetching messages:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSendMessage = async (e) => {
        e.preventDefault();
        if (!newMessage.trim()) return;

        try {
            await api.post('/chat', { content: newMessage, team: teamId });
            setNewMessage('');
        } catch (error) {
            console.error('Error sending message:', error);
        }
    };

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    const formatTime = (date) => {
        return new Date(date).toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit'
        });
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
            <div className="flex-1 flex flex-col">
                <div className="bg-white border-b border-gray-200 p-4 pl-16 md:pl-4">
                    <h1 className="text-2xl font-bold text-gray-900">Team Chat</h1>
                </div>

                <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50">
                    {messages.map((message) => (
                        <div
                            key={message._id}
                            className={`flex ${message?.sender?._id === user?._id ? 'justify-end' : 'justify-start'}`}
                        >
                            <div
                                className={`max-w-md px-4 py-2 rounded-lg ${message?.type === 'github'
                                    ? 'bg-blue-100 text-blue-900'
                                    : message?.sender?._id === user?._id
                                        ? 'bg-primary-600 text-white'
                                        : 'bg-white text-gray-900 border border-gray-200'
                                    } shadow-sm`}
                            >
                                {message?.sender?._id !== user?._id && (
                                    <div className="text-xs font-semibold mb-1 opacity-75">
                                        {message?.sender?.name || 'Unknown User'}
                                    </div>
                                )}
                                <div>{message.content}</div>
                                <div className={`text-[10px] mt-1 ${message?.sender?._id === user?._id ? 'text-primary-100' : 'text-blue-400'}`}>
                                    {formatTime(message.createdAt)}
                                </div>
                            </div>
                        </div>
                    ))}
                    <div ref={messagesEndRef} />
                </div>

                <div className="bg-white border-t border-gray-200 p-4">
                    <form onSubmit={handleSendMessage} className="flex gap-2">
                        <input
                            type="text"
                            value={newMessage}
                            onChange={(e) => setNewMessage(e.target.value)}
                            placeholder="Type a message..."
                            className="input-field flex-1"
                        />
                        <button type="submit" className="btn-primary">
                            Send
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Chat;
