'use client';
import { useEffect, useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import api from '@/lib/api';

function AcceptInviteContent() {
    const params = useSearchParams();
    const token = params.get('token');
    const { user, loading, refresh } = useAuth();
    const router = useRouter();
    const [status, setStatus] = useState<'loading' | 'success' | 'error'>(
        'loading',
    );
    const [message, setMessage] = useState('');

    useEffect(() => {
        if (loading) return;
        if (!user) {
            router.push(`/login?redirect=/accept-invite?token=${token}`);
            return;
        }
        if (!token) {
            setStatus('error');
            setMessage('Invalid invite link');
            return;
        }

        api
            .post('/invites/accept', { token })
            .then(async (r) => {
                await refresh();
                setStatus('success');
                setMessage(r.data.message);
                setTimeout(() => router.push('/dashboard'), 2000);
            })
            .catch((err) => {
                setStatus('error');
                setMessage(
                    err.response?.data?.message || 'Failed to accept invite',
                );
            });
    }, [loading, user, token]);

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
            <div className="bg-white p-8 rounded-xl shadow-sm border w-full max-w-md text-center">
                {status === 'loading' && (
                    <>
                        <div className="text-4xl mb-4">⏳</div>
                        <h1 className="text-xl font-bold text-gray-900">
                            Accepting invite...
                        </h1>
                    </>
                )}
                {status === 'success' && (
                    <>
                        <div className="text-4xl mb-4">🎉</div>
                        <h1 className="text-xl font-bold text-gray-900">
                            Welcome to the team!
                        </h1>
                        <p className="text-gray-500 mt-2">{message}</p>
                        <p className="text-sm text-gray-400 mt-4">
                            Redirecting to dashboard...
                        </p>
                    </>
                )}
                {status === 'error' && (
                    <>
                        <div className="text-4xl mb-4">❌</div>
                        <h1 className="text-xl font-bold text-gray-900">Invite failed</h1>
                        <p className="text-gray-500 mt-2">{message}</p>
                        <button
                            onClick={() => router.push('/dashboard')}
                            className="mt-4 bg-indigo-600 text-white px-6 py-2 rounded-lg text-sm font-medium"
                        >
                            Go to Dashboard
                        </button>
                    </>
                )}
            </div>
        </div>
    );
}

export default function AcceptInvitePage() {
    return (
        <Suspense>
            <AcceptInviteContent />
        </Suspense>
    );
}