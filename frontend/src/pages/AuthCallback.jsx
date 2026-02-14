import { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

const AuthCallback = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    useEffect(() => {
        const token = searchParams.get('token');
        const error = searchParams.get('error');

        if (token) {
            // Save token and redirect to dashboard
            localStorage.setItem('token', token);
            // Fetch user data
            fetch('/api/auth/me', {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
                .then(res => res.json())
                .then(user => {
                    localStorage.setItem('user', JSON.stringify(user));
                    navigate('/dashboard');
                    window.location.reload(); // Reload to update auth context
                })
                .catch(() => {
                    navigate('/login?error=auth_failed');
                });
        } else if (error) {
            navigate(`/login?error=${error}`);
        } else {
            navigate('/login');
        }
    }, [searchParams, navigate]);

    return (
        <div className="min-h-screen flex items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
    );
};

export default AuthCallback;
