import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Sidebar = ({ teamId }) => {
    const { user, logout } = useAuth();
    const location = useLocation();

    const isActive = (path) => location.pathname.startsWith(path);

    const NavItem = ({ to, icon, label, exact = false }) => {
        const active = exact ? location.pathname === to : isActive(to);
        return (
            <Link
                to={to}
                className={`flex items-center px-4 py-3 mb-1 rounded-xl transition-all duration-200 group ${active
                    ? 'bg-primary-500/10 text-primary-600 font-medium shadow-sm'
                    : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
                    }`}
            >
                <span className={`text-xl mr-3 transition-transform group-hover:scale-110 ${active ? 'scale-110' : ''}`}>
                    {icon}
                </span>
                <span className="text-sm">{label}</span>
                {active && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-primary-500 shadow-glow"></div>}
            </Link>
        );
    };

    const [isOpen, setIsOpen] = useState(false);

    // Close sidebar when route changes on mobile
    useEffect(() => {
        setIsOpen(false);
    }, [location.pathname]);

    return (
        <>
            {/* Mobile Toggle Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="md:hidden fixed top-4 left-4 z-50 p-2.5 bg-white/90 backdrop-blur-md rounded-xl shadow-lg border border-gray-100 text-gray-700 hover:text-primary-600 transition-colors"
                aria-label="Toggle Menu"
            >
                {isOpen ? (
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                ) : (
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                )}
            </button>

            {/* Mobile Backdrop */}
            {isOpen && (
                <div
                    className="md:hidden fixed inset-0 bg-blue-900/50 backdrop-blur-sm z-40 animate-fade-in"
                    onClick={() => setIsOpen(false)}
                />
            )}

            {/* Sidebar Container */}
            <div className={`
                w-[280px] bg-white/80 backdrop-blur-2xl border-r border-white/20 min-h-screen flex flex-col shadow-2xl z-40
                fixed md:static top-0 left-0 h-full transition-transform duration-300 ease-out
                ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
            `}>
                {/* Logo Section */}
                <div className="p-8 pb-6 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-600 flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-primary-500/30">
                            DC
                        </div>
                        <div>
                            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600">
                                DevCollab+
                            </h1>
                            <p className="text-xs text-gray-400 font-medium">Workspace</p>
                        </div>
                    </div>
                </div>

                {/* Navigation */}
                <nav className="flex-1 px-4 space-y-6 overflow-y-auto custom-scrollbar">
                    <div>
                        <p className="px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Main</p>
                        <NavItem to="/dashboard" icon="🏠" label="Dashboard" exact />
                        <NavItem to="/teams" icon="👥" label="Teams" exact />
                    </div>

                    {teamId && (
                        <div className="animate-fade-in">
                            <p className="px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 mt-6">
                                Team Workspace
                            </p>
                            <NavItem to={`/chat/${teamId}`} icon="💬" label="Chat" />
                            <NavItem to={`/tasks/${teamId}`} icon="✅" label="Tasks" />
                            <NavItem to={`/github/${teamId}`} icon="🔗" label="GitHub" />
                            <NavItem to={`/analytics/${teamId}`} icon="📊" label="Analytics" />
                            <NavItem to={`/activity/${teamId}`} icon="📋" label="Activity" />
                        </div>
                    )}
                </nav>

                {/* User Profile */}
                <div className="p-4 border-t border-gray-100 bg-gray-50/50">
                    <div className="flex items-center gap-3 mb-4 p-3 rounded-xl bg-white border border-gray-100 shadow-sm">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold shadow-md">
                            {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold text-gray-900 truncate">{user?.name}</p>
                            <p className="text-xs text-gray-500 truncate">{user?.email}</p>
                        </div>
                    </div>

                    <button
                        onClick={logout}
                        className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-red-600 bg-red-50 hover:bg-red-100 rounded-xl transition-colors duration-200 group"
                    >
                        <span>Log Out</span>
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                        </svg>
                    </button>
                </div>
            </div>
        </>
    );
};

export default Sidebar;
