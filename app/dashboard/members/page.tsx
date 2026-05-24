'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { Sidebar } from '../page';
import api from '@/lib/api';

export default function MembersPage() {
    const { user, loading, logout, activeOrganizationId, activeRole, setActiveOrganizationId } = useAuth();
    const router = useRouter();
    const [org, setOrg] = useState<any>(null);
    const [members, setMembers] = useState<any[]>([]);
    const [emailToInvite, setEmailToInvite] = useState('');
    const [roleToInvite, setRoleToInvite] = useState('MEMBER');
    const [inviteMsg, setInviteMsg] = useState('');
    const [errorMsg, setErrorMsg] = useState('');
    const [isInviting, setIsInviting] = useState(false);

    useEffect(() => {
        if (!loading && !user) router.push('/login');
        if (!loading && user && (!user.memberships || user.memberships.length === 0)) router.push('/create-org');
    }, [user, loading, router]);

    const fetchMembers = async () => {
        try {
            const orgRes = await api.get('/organizations/me');
            setOrg(orgRes.data);
            const memRes = await api.get('/organizations/members');
            setMembers(memRes.data);
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        if (activeOrganizationId) {
            fetchMembers();
        }
    }, [activeOrganizationId]);

    const handleInvite = async (e: React.FormEvent) => {
        e.preventDefault();
        setInviteMsg('');
        setErrorMsg('');
        setIsInviting(true);
        try {
            await api.post('/invites', {
                email: emailToInvite,
                role: roleToInvite,
            });
            setInviteMsg(`Invite sent to ${emailToInvite}`);
            setEmailToInvite('');
        } catch (err: any) {
            setErrorMsg(err.response?.data?.message || 'Failed to send invite');
        } finally {
            setIsInviting(false);
        }
    };

    const handleRemove = async (userId: string) => {
        if (!confirm('Remove this member?')) return;
        try {
            await api.delete(`/organizations/members/${userId}`);
            fetchMembers();
        } catch (err: any) {
            alert(err.response?.data?.message || 'Failed to remove member');
        }
    };

    if (loading || (!activeOrganizationId && user?.memberships && user.memberships.length > 0)) return null;

    const roleColors: Record<string, string> = {
        OWNER: 'bg-amber-100 text-amber-700',
        ADMIN: 'bg-indigo-100 text-indigo-700',
        MEMBER: 'bg-gray-100 text-gray-700',
    };

    const canManageMembers = activeRole === 'OWNER' || activeRole === 'ADMIN';

    return (
        <div className="min-h-screen flex bg-white text-gray-900 h-screen overflow-hidden">
            <Sidebar user={user} org={org} logout={logout} activeOrganizationId={activeOrganizationId} setActiveOrganizationId={setActiveOrganizationId} />

            <main className="flex-1 flex flex-col overflow-hidden bg-white">
                <div className="px-8 py-6 border-b border-gray-200 flex-shrink-0 bg-white">
                    <h1 className="text-2xl font-bold text-gray-900">Team Members</h1>
                    <p className="text-sm text-gray-500 mt-1">
                        Manage who has access to {org?.name || 'your organization'}
                    </p>
                </div>

                <div className="flex-1 overflow-y-auto px-8 py-6 bg-gray-50">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Member List */}
                        <div className="lg:col-span-2">
                            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                                <div className="px-6 py-4 border-b border-gray-200 bg-gray-50/50">
                                    <h2 className="text-lg font-bold text-gray-900">All members ({members.length})</h2>
                                </div>
                                <div className="divide-y divide-gray-100">
                                    {members.map((m) => (
                                        <div key={m.id} className="p-6 flex items-center gap-4 hover:bg-gray-50 transition-colors">
                                            <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-sm font-bold text-gray-600 flex-shrink-0">
                                                {(m.name || m.email || 'U')[0].toUpperCase()}
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-center gap-2">
                                                    <span className="text-sm font-medium text-gray-900 truncate">
                                                        {m.name || '—'}
                                                    </span>
                                                    {m.id === user?.id && (
                                                        <span className="text-[10px] bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded-full font-medium">
                                                            You
                                                        </span>
                                                    )}
                                                </div>
                                                <div className="text-sm text-gray-500 truncate">{m.email}</div>
                                            </div>
                                            <div className={`text-xs px-2.5 py-1 rounded-full font-medium ${roleColors[m.role] || roleColors.MEMBER}`}>
                                                {m.role}
                                            </div>
                                            {canManageMembers && m.role !== 'OWNER' && (
                                                <button
                                                    onClick={() => handleRemove(m.id)}
                                                    className="ml-4 text-sm text-red-600 hover:text-red-700 font-medium"
                                                >
                                                    Remove
                                                </button>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Invite Form */}
                        <div>
                            {canManageMembers ? (
                                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 sticky top-6">
                                    <h2 className="text-lg font-bold text-gray-900 mb-2">Invite new member</h2>
                                    <p className="text-sm text-gray-500 mb-6">Send an email invitation to join your workspace.</p>
                                    
                                    {inviteMsg && (
                                        <div className="mb-4 bg-emerald-50 border border-emerald-200 text-emerald-700 px-4 py-3 rounded-lg text-sm">
                                            {inviteMsg}
                                        </div>
                                    )}
                                    {errorMsg && (
                                        <div className="mb-4 bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg text-sm">
                                            {errorMsg}
                                        </div>
                                    )}

                                    <form onSubmit={handleInvite} className="space-y-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Email address</label>
                                            <input
                                                type="email"
                                                required
                                                placeholder="colleague@company.com"
                                                value={emailToInvite}
                                                onChange={(e) => setEmailToInvite(e.target.value)}
                                                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
                                            <select
                                                value={roleToInvite}
                                                onChange={(e) => setRoleToInvite(e.target.value)}
                                                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                            >
                                                <option value="MEMBER">Member</option>
                                                <option value="ADMIN">Admin</option>
                                            </select>
                                        </div>
                                        <button
                                            type="submit"
                                            disabled={isInviting}
                                            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
                                        >
                                            {isInviting ? 'Sending invite...' : 'Send invite'}
                                        </button>
                                    </form>
                                </div>
                            ) : (
                                <div className="bg-gray-50 rounded-xl border border-gray-200 p-6 text-center">
                                    <div className="text-gray-400 mb-2 text-2xl">🔒</div>
                                    <h3 className="text-sm font-medium text-gray-900 mb-1">Invite members</h3>
                                    <p className="text-xs text-gray-500">Only Admins and Owners can invite new members to the organization.</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}