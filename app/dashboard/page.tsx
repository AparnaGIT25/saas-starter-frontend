'use client';
import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import api from '@/lib/api';

export function Sidebar({ user, org, logout, activeOrganizationId, setActiveOrganizationId }: any) {
    const pathname = usePathname();
    const router = useRouter();

    const navItems = [
        { href: '/dashboard', label: 'Dashboard', icon: '⊞' },
        { href: '/dashboard/members', label: 'Members', icon: '👥' },
        { href: '/dashboard/billing', label: 'Billing', icon: '💳' },
    ];

    const roleColors: Record<string, string> = {
        OWNER: 'bg-amber-100 text-amber-700',
        ADMIN: 'bg-indigo-100 text-indigo-700',
        MEMBER: 'bg-gray-100 text-gray-700',
    };

    const activeMembership = user?.memberships?.find((m: any) => m.organizationId === activeOrganizationId);

    return (
        <aside className="w-64 bg-gray-50 border-r border-gray-200 flex flex-col flex-shrink-0">
            {/* Logo */}
            <div className="p-4 border-b border-gray-200 flex items-center gap-2">
                <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-sm font-bold text-white">
                    S
                </div>
                <span className="text-base font-semibold text-gray-900">SaaS Starter</span>
            </div>

            {/* Org Switcher */}
            <div className="p-4 border-b border-gray-200">
                <div className="text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wider">Workspace</div>
                <select 
                    className="w-full bg-white border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block p-2.5 mb-2"
                    value={activeOrganizationId || ''}
                    onChange={(e) => setActiveOrganizationId(e.target.value)}
                >
                    {user?.memberships?.map((m: any) => (
                        <option key={m.organizationId} value={m.organizationId}>
                            {m.organization.name}
                        </option>
                    ))}
                </select>
                <button 
                    onClick={() => router.push('/create-org')}
                    className="w-full flex items-center justify-center gap-2 px-3 py-2 text-sm font-medium text-indigo-600 bg-indigo-50 hover:bg-indigo-100 rounded-lg transition-colors"
                >
                    <span className="text-lg leading-none">+</span> New Organization
                </button>
                {org && (
                    <div className="inline-flex items-center gap-1 text-[10px] font-semibold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full mt-3">
                        ★ {org?.plan || 'FREE'}
                    </div>
                )}
            </div>

            {/* Nav */}
            <nav className="flex-1 px-3 space-y-1 mt-4">
                {navItems.map((item) => (
                    <Link
                        key={item.href}
                        href={item.href}
                        className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                            pathname === item.href
                                ? 'bg-indigo-50 text-indigo-700'
                                : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                        }`}
                    >
                        <span>{item.icon}</span>
                        {item.label}
                    </Link>
                ))}
            </nav>

            {/* User */}
            <div className="p-4 border-t border-gray-200">
                <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-sm font-medium text-indigo-700 flex-shrink-0">
                        {(user?.name || user?.email || 'U')[0].toUpperCase()}
                    </div>
                    <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-gray-900 truncate">
                            {user?.name || 'User'}
                        </div>
                        <div className={`inline-flex text-[10px] px-1.5 py-0.5 rounded-md font-medium mt-0.5 ${roleColors[activeMembership?.role || 'MEMBER']}`}>
                            {activeMembership?.role || 'MEMBER'}
                        </div>
                    </div>
                </div>
                <button
                    onClick={logout}
                    className="w-full text-left text-xs font-medium text-gray-500 hover:text-gray-700 transition-colors"
                >
                    Sign out
                </button>
            </div>
        </aside>
    );
}

export default function DashboardPage() {
    const { user, loading, logout, activeOrganizationId, activeRole, setActiveOrganizationId } = useAuth();
    const [org, setOrg] = useState<any>(null);
    const [members, setMembers] = useState<any[]>([]);
    const [subscription, setSubscription] = useState<any>(null);
    const router = useRouter();

    useEffect(() => {
        if (!loading && !user) router.push('/login');
        if (!loading && user && (!user.memberships || user.memberships.length === 0)) router.push('/create-org');
    }, [user, loading, router]);

    useEffect(() => {
        if (activeOrganizationId) {
            api.get('/organizations/me').then((r) => setOrg(r.data)).catch(console.error);
            api.get('/organizations/members').then((r) => setMembers(r.data)).catch(console.error);
            api.get('/billing/subscription').then((r) => setSubscription(r.data)).catch(console.error);
        }
    }, [activeOrganizationId]);

    if (loading) {
        return (
            <div className="min-h-screen bg-white flex items-center justify-center">
                <div className="flex flex-col items-center gap-3">
                    <div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
                    <span className="text-sm text-gray-500 font-medium">Loading your workspace...</span>
                </div>
            </div>
        );
    }

    const hour = new Date().getHours();
    const greeting =
        hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';

    const stats = [
        {
            label: 'Total members',
            value: members.length,
            sub: `${members.filter((m) => m.role === 'ADMIN').length} admins`,
            icon: '👥',
            bg: 'bg-indigo-100',
            color: 'text-indigo-600',
        },
        {
            label: 'Your role',
            value: activeRole,
            sub: 'in this org',
            icon: '👑',
            bg: 'bg-amber-100',
            color: 'text-amber-600',
        },
        {
            label: 'Current plan',
            value: org?.plan || 'FREE',
            sub: subscription?.currentPeriodEnd
                ? `renews ${new Date(subscription.currentPeriodEnd).toLocaleDateString()}`
                : 'upgrade anytime',
            icon: '⚡',
            bg: 'bg-emerald-100',
            color: 'text-emerald-600',
        },
        {
            label: 'Org slug',
            value: `/${org?.slug || '...'}`,
            sub: 'your unique handle',
            icon: '🔗',
            bg: 'bg-pink-100',
            color: 'text-pink-600',
        },
    ];

    const roleColors: Record<string, string> = {
        OWNER: 'bg-amber-100 text-amber-700',
        ADMIN: 'bg-indigo-100 text-indigo-700',
        MEMBER: 'bg-gray-100 text-gray-600',
    };

    return (
        <div className="min-h-screen flex bg-white text-gray-900 h-screen overflow-hidden">
            <Sidebar user={user} org={org} logout={logout} />

            <main className="flex-1 flex flex-col overflow-hidden bg-white">
                {/* Top bar */}
                <div className="px-8 py-6 border-b border-gray-200 flex flex-col md:flex-row md:items-center justify-between gap-4 flex-shrink-0 bg-white">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">
                            {greeting}, {user?.name?.split(' ')[0] || 'there'} 👋
                        </h1>
                        <p className="text-sm text-gray-500 mt-1">
                            Here is what is happening in {org?.name || 'your organization'}
                        </p>
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 self-start md:self-auto">
                        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                        <span className="text-xs font-medium text-emerald-700">All systems operational</span>
                    </div>
                </div>

                {/* Scrollable content */}
                <div className="flex-1 overflow-y-auto px-8 py-6 bg-gray-50">
                    {/* Stats */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                        {stats.map((stat) => (
                            <div
                                key={stat.label}
                                className="bg-white rounded-xl shadow-sm border border-gray-200 p-5"
                            >
                                <div className="flex items-start justify-between mb-4">
                                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-xl ${stat.bg} ${stat.color}`}>
                                        {stat.icon}
                                    </div>
                                </div>
                                <div className="text-sm font-medium text-gray-500 mb-1">{stat.label}</div>
                                <div className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</div>
                                <div className="text-xs text-gray-400">{stat.sub}</div>
                            </div>
                        ))}
                    </div>

                    {/* Two column */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Members card */}
                        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-lg font-bold text-gray-900">Team members</h2>
                                <Link
                                    href="/dashboard/members"
                                    className="text-sm font-medium text-indigo-600 hover:text-indigo-700"
                                >
                                    Manage all →
                                </Link>
                            </div>
                            <div className="divide-y divide-gray-100">
                                {members.slice(0, 5).map((m) => (
                                    <div key={m.id} className="py-3 flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-sm font-bold text-gray-600 flex-shrink-0">
                                            {(m.name || m.email || 'U')[0].toUpperCase()}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="text-sm font-medium text-gray-900 truncate">
                                                {m.name || '—'}
                                            </div>
                                            <div className="text-sm text-gray-500 truncate">{m.email}</div>
                                        </div>
                                        <div className={`text-xs px-2.5 py-1 rounded-full font-medium ${roleColors[m.role] || roleColors.MEMBER}`}>
                                            {m.role}
                                        </div>
                                    </div>
                                ))}
                                {members.length === 0 && (
                                    <div className="text-sm text-gray-500 text-center py-8">
                                        No members yet — invite your team!
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Right column */}
                        <div className="flex flex-col gap-6">
                            {/* Plan card */}
                            <div className="bg-gradient-to-br from-indigo-50 to-white rounded-xl shadow-sm border border-indigo-100 p-6">
                                <div className="text-xs font-bold text-indigo-600 uppercase tracking-widest mb-2">
                                    Current plan
                                </div>
                                <div className="text-3xl font-bold text-gray-900 mb-2">
                                    {org?.plan || 'FREE'}
                                </div>
                                <div className="text-sm text-gray-600 mb-6">
                                    {org?.plan === 'FREE'
                                        ? 'Upgrade to unlock more'
                                        : subscription?.currentPeriodEnd
                                            ? `Renews ${new Date(subscription.currentPeriodEnd).toLocaleDateString()}`
                                            : 'Active subscription'}
                                </div>
                                <Link
                                    href="/dashboard/billing"
                                    className="block w-full text-center bg-indigo-600 text-white text-sm font-medium py-2.5 rounded-lg hover:bg-indigo-700 transition-colors shadow-sm"
                                >
                                    {org?.plan === 'FREE' ? 'Upgrade plan →' : 'Manage billing →'}
                                </Link>
                            </div>

                            {/* Quick actions */}
                            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                                <h2 className="text-sm font-bold text-gray-900 mb-4">Quick actions</h2>
                                <div className="space-y-3">
                                    <Link
                                        href="/dashboard/members"
                                        className="flex items-center gap-3 p-3 rounded-lg border border-gray-100 hover:border-indigo-100 hover:bg-indigo-50 transition-colors group"
                                    >
                                        <div className="w-8 h-8 rounded-lg bg-indigo-100 flex items-center justify-center text-indigo-600 flex-shrink-0 group-hover:bg-white transition-colors">
                                            👥
                                        </div>
                                        <div>
                                            <div className="text-sm font-medium text-gray-900">Invite member</div>
                                            <div className="text-xs text-gray-500">Add to your team</div>
                                        </div>
                                    </Link>
                                    <Link
                                        href="/dashboard/billing"
                                        className="flex items-center gap-3 p-3 rounded-lg border border-gray-100 hover:border-emerald-100 hover:bg-emerald-50 transition-colors group"
                                    >
                                        <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-600 flex-shrink-0 group-hover:bg-white transition-colors">
                                            ⚡
                                        </div>
                                        <div>
                                            <div className="text-sm font-medium text-gray-900">Upgrade plan</div>
                                            <div className="text-xs text-gray-500">Unlock more features</div>
                                        </div>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}