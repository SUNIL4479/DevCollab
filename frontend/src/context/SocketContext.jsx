import { createContext, useContext, useEffect, useState } from 'react';
import { io } from 'socket.io-client';
import { useAuth } from './AuthContext';

const SocketContext = createContext();

export const useSocket = () => {
    const context = useContext(SocketContext);
    if (!context) {
        throw new Error('useSocket must be used within SocketProvider');
    }
    return context;
};

export const SocketProvider = ({ children }) => {
    const [socket, setSocket] = useState(null);
    const { user } = useAuth();

    useEffect(() => {
        if (user) {
            const newSocket = io();
            setSocket(newSocket);

            return () => {
                newSocket.close();
            };
        } else {
            if (socket) {
                socket.close();
                setSocket(null);
            }
        }
    }, [user]);

    const joinTeam = (teamId) => {
        if (socket) {
            socket.emit('join:team', teamId);
        }
    };

    const leaveTeam = (teamId) => {
        if (socket) {
            socket.emit('leave:team', teamId);
        }
    };

    const setOnline = (teamId) => {
        if (socket && user) {
            socket.emit('user:online', { userId: user._id, teamId });
        }
    };

    const value = {
        socket,
        joinTeam,
        leaveTeam,
        setOnline
    };

    return <SocketContext.Provider value={value}>{children}</SocketContext.Provider>;
};
