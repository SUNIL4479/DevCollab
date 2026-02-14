import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { useSocket } from '../context/SocketContext';
import api from '../services/api';

const GitHub = () => {
    const { teamId } = useParams();
    const { socket, joinTeam } = useSocket();

    const [team, setTeam] = useState(null);
    const [repoOwner, setRepoOwner] = useState('');
    const [repoName, setRepoName] = useState('');


    const [iframeUrl, setIframeUrl] = useState('');

    useEffect(() => {
        fetchTeam();
        if (socket) {
            joinTeam(teamId);
        }
    }, [teamId, socket]);

    useEffect(() => {
        if (team?.githubRepo) {
            setIframeUrl(`https://github1s.com/${team.githubRepo.owner}/${team.githubRepo.repo}`);
        }
    }, [team]);

    const fetchTeam = async () => {
        try {
            const { data } = await api.get(`/teams/${teamId}`);
            setTeam(data);
        } catch (error) {
            console.error('Error fetching team:', error);
        }
    };

    const handleLinkRepo = async (e) => {
        e.preventDefault();
        try {
            await api.post(`/teams/${teamId}/link-repo`, { owner: repoOwner, repo: repoName });
            fetchTeam();
            const url = `https://github1s.com/${repoOwner}/${repoName}`;
            setIframeUrl(url);
            alert('Repository linked successfully!');
        } catch (error) {
            console.error('Error linking repo:', error);
            alert('Failed to link repository');
        }
    };

    return (
        <div className="flex h-screen">
            <Sidebar teamId={teamId} />
            <div className="flex-1 flex flex-col overflow-hidden">
                <div className="bg-white border-b border-gray-200 p-4 pl-16 md:pl-4">
                    <h1 className="text-2xl font-bold text-gray-900">GitHub Integration</h1>
                </div>

                <div className="flex-1 overflow-hidden p-6 flex flex-col">
                    {!team?.githubRepo ? (
                        <div className="card max-w-2xl mx-auto w-full">
                            <h2 className="text-xl font-semibold mb-4">Link GitHub Repository</h2>

                            <form onSubmit={handleLinkRepo} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Repository Owner</label>
                                    <input
                                        type="text"
                                        value={repoOwner}
                                        onChange={(e) => setRepoOwner(e.target.value)}
                                        placeholder="username or organization"
                                        className="input-field"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Repository Name</label>
                                    <input
                                        type="text"
                                        value={repoName}
                                        onChange={(e) => setRepoName(e.target.value)}
                                        placeholder="repository-name"
                                        className="input-field"
                                        required
                                    />
                                </div>
                                <button type="submit" className="btn-primary">Link Repository</button>
                            </form>
                        </div>
                    ) : (
                        <div className="flex-1 flex flex-col min-h-0">
                            <div className="card mb-4 shrink-0 flex justify-between items-center">
                                <div>
                                    <h2 className="text-xl font-semibold mb-1">Connected Repository</h2>
                                    <p className="text-primary-600 font-mono">{team.githubRepo.fullName}</p>
                                </div>
                                <button
                                    onClick={() => setTeam({ ...team, githubRepo: null })}
                                    className="text-sm text-red-600 hover:text-red-800"
                                >
                                    Unlink
                                </button>
                            </div>

                            {iframeUrl && (
                                <div className="flex-1 border border-gray-200 rounded-lg overflow-hidden bg-white shadow-sm">
                                    <iframe
                                        src={iframeUrl}
                                        title="GitHub Repository Viewer"
                                        className="w-full h-full border-0"
                                        allow="accelerometer; ambient-light-sensor; camera; encrypted-media; geolocation; gyroscope; hid; microphone; midi; payment; usb; vr; xr-spatial-tracking"
                                        sandbox="allow-forms allow-modals allow-popups allow-presentation allow-same-origin allow-scripts"
                                    />
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default GitHub;
