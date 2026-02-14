import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Home = () => {
    const { user } = useAuth();

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-primary-50/30 flex flex-col relative overflow-hidden">
            {/* Animated Background Elements */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
                <div className="absolute top-[-10%] right-[10%] w-[600px] h-[600px] bg-primary-400/20 rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
                <div className="absolute top-[30%] left-[-10%] w-[500px] h-[500px] bg-accent-400/20 rounded-full mix-blend-multiply filter blur-3xl animate-blob animate-delay-200"></div>
                <div className="absolute bottom-[10%] right-[30%] w-[550px] h-[550px] bg-blue-400/15 rounded-full mix-blend-multiply filter blur-3xl animate-blob animate-delay-400"></div>
            </div>

            {/* Navbar */}
            <nav className="relative z-20 bg-white/80 backdrop-blur-xl border-b border-gray-200/50 shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16">
                        <div className="flex items-center gap-3 group">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-600 to-accent-600 flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-110">
                                <span className="text-white font-bold text-xl">D</span>
                            </div>
                            <span className="text-2xl font-bold text-gradient">
                                DevCollab+
                            </span>
                        </div>
                        <div className="flex items-center gap-4">
                            {user ? (
                                <Link
                                    to="/dashboard"
                                    className="btn-primary"
                                >
                                    <span className="relative z-10">Go to Dashboard</span>
                                </Link>
                            ) : (
                                <>
                                    <Link
                                        to="/login"
                                        className="text-gray-600 hover:text-primary-600 font-semibold px-4 py-2 transition-all duration-300"
                                    >
                                        Login
                                    </Link>
                                    <Link
                                        to="/signup"
                                        className="btn-primary"
                                    >
                                        <span className="relative z-10">Sign Up</span>
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </nav>

            <main className="flex-1 relative z-10">
                {/* Hero Section */}
                <section className="relative overflow-hidden pt-20 pb-32">
                    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <div className="animate-fade-in">
                            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-100 border border-primary-200 rounded-full text-primary-700 font-semibold text-sm mb-8 animate-scale-in">
                                <span className="w-2 h-2 bg-primary-600 rounded-full animate-pulse"></span>
                                Now with AI-powered insights
                            </div>
                        </div>

                        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-gray-900 tracking-tight mb-8 animate-slide-up">
                            Seamless Collaboration for <br />
                            <span className="text-gradient-vibrant inline-block mt-2">
                                Modern Dev Teams
                            </span>
                        </h1>

                        <p className="mt-6 max-w-3xl mx-auto text-xl text-gray-600 leading-relaxed mb-12 animate-slide-up animate-delay-100">
                            DevCollab+ brings your team's communication, task management, and GitHub workflow into one unified, real-time platform.
                            <span className="block mt-2 font-semibold text-primary-600">Ship faster. Collaborate better.</span>
                        </p>

                        <div className="flex flex-wrap justify-center gap-4 mb-16 animate-slide-up animate-delay-200">
                            {user ? (
                                <Link
                                    to="/dashboard"
                                    className="btn-primary px-10 py-4 text-lg shadow-primary"
                                >
                                    <span className="relative z-10 flex items-center gap-2">
                                        Go to Dashboard
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                        </svg>
                                    </span>
                                </Link>
                            ) : (
                                <Link
                                    to="/signup"
                                    className="btn-primary px-10 py-4 text-lg shadow-primary"
                                >
                                    <span className="relative z-10 flex items-center gap-2">
                                        Get Started for Free
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                        </svg>
                                    </span>
                                </Link>
                            )}
                            <a
                                href="#features"
                                className="btn-secondary px-10 py-4 text-lg"
                            >
                                Learn More
                            </a>
                        </div>

                        {/* Dashboard Preview with Enhanced Design */}
                        <div className="mt-16 relative mx-auto max-w-6xl animate-slide-up animate-delay-300">
                            <div className="absolute -inset-4 bg-gradient-to-r from-primary-600 to-accent-600 rounded-3xl blur-2xl opacity-20 animate-pulse-slow"></div>
                            <div className="relative shadow-2xl rounded-2xl overflow-hidden border border-gray-200/50 bg-white backdrop-blur-xl">
                                <div className="bg-gradient-to-r from-gray-100 to-gray-50 h-10 flex items-center px-4 gap-2 border-b border-gray-200">
                                    <div className="w-3 h-3 rounded-full bg-red-400 hover:bg-red-500 transition-colors cursor-pointer"></div>
                                    <div className="w-3 h-3 rounded-full bg-yellow-400 hover:bg-yellow-500 transition-colors cursor-pointer"></div>
                                    <div className="w-3 h-3 rounded-full bg-green-400 hover:bg-green-500 transition-colors cursor-pointer"></div>
                                    <div className="ml-4 text-xs text-gray-500 font-medium">DevCollab+ Dashboard</div>
                                </div>
                                <div className="aspect-video bg-gradient-to-br from-gray-50 via-white to-primary-50/30 flex items-center justify-center p-12 relative overflow-hidden">
                                    {/* Decorative Grid */}
                                    <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px]"></div>

                                    {/* Mock Dashboard Elements */}
                                    <div className="relative z-10 w-full max-w-4xl grid grid-cols-3 gap-4">
                                        <div className="col-span-2 bg-white rounded-xl p-4 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                                            <div className="h-3 w-1/3 bg-gradient-to-r from-primary-200 to-primary-300 rounded mb-3"></div>
                                            <div className="h-2 w-full bg-gray-100 rounded mb-2"></div>
                                            <div className="h-2 w-5/6 bg-gray-100 rounded"></div>
                                        </div>
                                        <div className="bg-white rounded-xl p-4 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                                            <div className="h-3 w-2/3 bg-gradient-to-r from-accent-200 to-accent-300 rounded mb-3"></div>
                                            <div className="h-2 w-full bg-gray-100 rounded mb-2"></div>
                                            <div className="h-2 w-4/5 bg-gray-100 rounded"></div>
                                        </div>
                                        <div className="bg-white rounded-xl p-4 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                                            <div className="h-3 w-2/3 bg-gradient-to-r from-blue-200 to-blue-300 rounded mb-3"></div>
                                            <div className="h-2 w-full bg-gray-100 rounded mb-2"></div>
                                            <div className="h-2 w-3/4 bg-gray-100 rounded"></div>
                                        </div>
                                        <div className="col-span-2 bg-white rounded-xl p-4 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                                            <div className="h-3 w-1/4 bg-gradient-to-r from-purple-200 to-purple-300 rounded mb-3"></div>
                                            <div className="h-2 w-full bg-gray-100 rounded mb-2"></div>
                                            <div className="h-2 w-4/5 bg-gray-100 rounded"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Stats Section */}
                        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto animate-slide-up animate-delay-400">
                            <div className="text-center p-6 rounded-2xl bg-white/50 backdrop-blur-sm border border-gray-200/50 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                                <div className="text-4xl font-bold text-gradient mb-2">10K+</div>
                                <div className="text-gray-600 font-medium">Active Teams</div>
                            </div>
                            <div className="text-center p-6 rounded-2xl bg-white/50 backdrop-blur-sm border border-gray-200/50 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                                <div className="text-4xl font-bold text-gradient mb-2">50K+</div>
                                <div className="text-gray-600 font-medium">Developers</div>
                            </div>
                            <div className="text-center p-6 rounded-2xl bg-white/50 backdrop-blur-sm border border-gray-200/50 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                                <div className="text-4xl font-bold text-gradient mb-2">99.9%</div>
                                <div className="text-gray-600 font-medium">Uptime</div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Features Section */}
                <section id="features" className="py-24 bg-white relative">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-16 animate-fade-in">
                            <div className="inline-block px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-semibold mb-4">
                                FEATURES
                            </div>
                            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
                                Everything you need to <span className="text-gradient">ship faster</span>
                            </h2>
                            <p className="mt-4 max-w-2xl text-xl text-gray-600 mx-auto">
                                No more context switching. We've combined the essential tools your development team needs.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {[
                                { icon: '💬', title: 'Real-time Chat', desc: 'Communicate instantly with your team. Share code snippets, images, and discuss ideas without leaving the context of your work.', gradient: 'from-blue-400 to-primary-600' },
                                { icon: '✅', title: 'Kanban Task Board', desc: 'Organize your workflow visually. Drag and drop tasks, assign members, and track progress from Todo to Done.', gradient: 'from-purple-400 to-indigo-600' },
                                { icon: '🔗', title: 'GitHub Integration', desc: 'Connect your repositories. See commits, PRs, and reviews flow directly into your team\'s feed and chat.', gradient: 'from-gray-700 to-black' },
                                { icon: '📊', title: 'Contribution Analytics', desc: 'Track performance with automated contribution scores. See who\'s leading the charts in commits, PRs, and tasks.', gradient: 'from-green-400 to-emerald-600' },
                                { icon: '📝', title: 'Activity Timeline', desc: 'A complete audit trail of your team\'s actions. Never lose track of what happened when and by whom.', gradient: 'from-orange-400 to-red-600' },
                                { icon: '🔒', title: 'Secure & Private', desc: 'Built with industry-standard security. JWT authentication, role-based access control, and secure data storage.', gradient: 'from-pink-400 to-rose-600' },
                            ].map((feature, index) => (
                                <div
                                    key={index}
                                    className="group relative p-8 bg-gradient-to-br from-gray-50 to-white rounded-2xl border border-gray-200 hover:border-primary-300 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 overflow-hidden"
                                    style={{ animationDelay: `${index * 100}ms` }}
                                >
                                    <div className={`absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-gradient-to-br ${feature.gradient} rounded-full opacity-0 group-hover:opacity-10 blur-2xl transition-opacity duration-500`}></div>

                                    <div className={`inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br ${feature.gradient} text-white shadow-lg mb-4 group-hover:scale-110 transition-transform duration-300`}>
                                        <span className="text-2xl">{feature.icon}</span>
                                    </div>

                                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors">
                                        {feature.title}
                                    </h3>
                                    <p className="text-gray-600 leading-relaxed">
                                        {feature.desc}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="relative py-24 overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary-600 via-primary-700 to-accent-600"></div>
                    <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjA1IiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-30"></div>

                    <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
                            Ready to boost your team's productivity?
                        </h2>
                        <p className="text-xl text-primary-100 mb-10 max-w-2xl mx-auto leading-relaxed">
                            Join thousands of developers delivering high-quality software faster with DevCollab+. Start collaborating today.
                        </p>
                        <Link
                            to="/signup"
                            className="inline-flex items-center gap-3 px-10 py-4 rounded-xl bg-white text-primary-600 font-bold text-lg hover:bg-gray-50 transition-all duration-300 shadow-2xl hover:shadow-white/20 hover:-translate-y-1"
                        >
                            Start Collaborating Now
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                            </svg>
                        </Link>
                    </div>
                </section>
            </main>

            {/* Footer */}
            <footer className="relative z-10 bg-gray-900 text-gray-400 py-12 border-t border-gray-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                        <div className="text-center md:text-left">
                            <div className="flex items-center gap-3 justify-center md:justify-start mb-2">
                                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-600 to-accent-600 flex items-center justify-center">
                                    <span className="text-white font-bold">D</span>
                                </div>
                                <span className="text-xl font-bold text-white">DevCollab+</span>
                            </div>
                            <p className="text-sm">© 2024 DevCollab Inc. All rights reserved.</p>
                        </div>
                        <div className="flex gap-8">
                            <a href="#" className="hover:text-white transition-colors font-medium">Privacy Policy</a>
                            <a href="#" className="hover:text-white transition-colors font-medium">Terms of Service</a>
                            <a href="#" className="hover:text-white transition-colors font-medium">Contact</a>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Home;
