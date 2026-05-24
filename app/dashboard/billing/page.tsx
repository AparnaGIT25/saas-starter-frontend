'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { Sidebar } from '../page';
import api from '@/lib/api';

export default function BillingPage() {
    const { user, loading, logout, activeOrganizationId, setActiveOrganizationId } = useAuth();
    const router = useRouter();
    const [org, setOrg] = useState<any>(null);
    const [subscription, setSubscription] = useState<any>(null);
    const [billingLoading, setBillingLoading] = useState(false);
    const [portalLoading, setPortalLoading] = useState(false);
    const [billingInterval, setBillingInterval] = useState<'month' | 'year'>('month');

    useEffect(() => {
        if (!loading && !user) router.push('/login');
        if (!loading && user && (!user.memberships || user.memberships.length === 0)) router.push('/create-org');
    }, [user, loading, router]);

    useEffect(() => {
        if (activeOrganizationId) {
            api.get('/organizations/me').then((r) => setOrg(r.data)).catch(console.error);
            api.get('/billing/subscription').then((r) => setSubscription(r.data)).catch(console.error);
        }
    }, [activeOrganizationId]);

    const handleCheckout = async (planEnum: string) => {
        setBillingLoading(true);
        try {
            const res = await api.post('/billing/checkout', { plan: planEnum });
            window.location.href = res.data.url;
        } catch (err: any) {
            alert(err.response?.data?.message || 'Failed to start checkout');
        } finally {
            setBillingLoading(false);
        }
    };

    const handlePortal = async () => {
        setPortalLoading(true);
        try {
            const res = await api.post('/billing/portal');
            window.location.href = res.data.url;
        } catch (err: any) {
            alert(err.response?.data?.message || 'Failed to open billing portal');
        } finally {
            setPortalLoading(false);
        }
    };

    if (loading || (!activeOrganizationId && user?.memberships && user.memberships.length > 0)) {
        return (
            <div className="min-h-screen bg-white flex items-center justify-center">
                <div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    const plans = [
        {
            name: 'Pro',
            planEnum: 'PRO',
            price: billingInterval === 'month' ? '$29' : '$290',
            interval: billingInterval === 'month' ? '/mo' : '/yr',
            features: ['Up to 20 members', 'Advanced permissions', 'Priority support', 'Custom domain'],
            popular: true
        },
        {
            name: 'Enterprise',
            planEnum: 'ENTERPRISE',
            price: billingInterval === 'month' ? '$99' : '$990',
            interval: billingInterval === 'month' ? '/mo' : '/yr',
            features: ['Unlimited members', 'SSO & SCIM', 'Dedicated account manager', 'SLA 99.9%'],
            popular: false
        }
    ];

    const currentPlan = org?.plan || 'FREE';
    const isSubscribed = currentPlan !== 'FREE';

    return (
        <div className="min-h-screen flex bg-white text-gray-900 h-screen overflow-hidden">
            <Sidebar user={user} org={org} logout={logout} activeOrganizationId={activeOrganizationId} setActiveOrganizationId={setActiveOrganizationId} />

            <main className="flex-1 flex flex-col overflow-hidden bg-white">
                <div className="px-8 py-6 border-b border-gray-200 flex-shrink-0 bg-white">
                    <h1 className="text-2xl font-bold text-gray-900">Billing & Plans</h1>
                    <p className="text-sm text-gray-500 mt-1">
                        Manage your subscription, payment methods, and billing history.
                    </p>
                </div>

                <div className="flex-1 overflow-y-auto px-8 py-6 bg-gray-50">
                    <div className="max-w-4xl">
                        {/* Current Plan Overview */}
                        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                <div>
                                    <h2 className="text-lg font-bold text-gray-900 mb-1">Current Plan</h2>
                                    <div className="flex items-center gap-3">
                                        <span className="text-3xl font-bold text-indigo-600 uppercase">
                                            {currentPlan}
                                        </span>
                                        {subscription?.status && (
                                            <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                                                subscription.status === 'active' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                                            }`}>
                                                {subscription.status}
                                            </span>
                                        )}
                                    </div>
                                    <p className="text-sm text-gray-500 mt-2">
                                        {isSubscribed && subscription?.currentPeriodEnd
                                            ? `Your subscription renews on ${new Date(subscription.currentPeriodEnd).toLocaleDateString()}`
                                            : 'You are currently on the free plan.'}
                                    </p>
                                </div>
                                <div>
                                    {isSubscribed ? (
                                        <button
                                            onClick={handlePortal}
                                            disabled={portalLoading}
                                            className="px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
                                        >
                                            {portalLoading ? 'Opening portal...' : 'Manage subscription'}
                                        </button>
                                    ) : (
                                        <div className="text-sm text-gray-500 italic">
                                            Upgrade below to unlock features
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Upgrade Options */}
                        {!isSubscribed && (
                            <div>
                                <div className="flex items-center justify-between mb-6">
                                    <h2 className="text-lg font-bold text-gray-900">Available Plans</h2>
                                    
                                    {/* Billing toggle */}
                                    <div className="bg-gray-200 p-1 rounded-lg inline-flex">
                                        <button
                                            onClick={() => setBillingInterval('month')}
                                            className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${
                                                billingInterval === 'month' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-900'
                                            }`}
                                        >
                                            Monthly
                                        </button>
                                        <button
                                            onClick={() => setBillingInterval('year')}
                                            className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${
                                                billingInterval === 'year' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-900'
                                            }`}
                                        >
                                            Yearly <span className="text-emerald-600 text-xs">-20%</span>
                                        </button>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {plans.map((plan) => (
                                        <div key={plan.name} className={`bg-white rounded-xl shadow-sm border ${plan.popular ? 'border-indigo-500 ring-1 ring-indigo-500' : 'border-gray-200'} p-6 relative flex flex-col`}>
                                            {plan.popular && (
                                                <div className="absolute top-0 right-6 -translate-y-1/2">
                                                    <span className="bg-indigo-600 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                                                        Most Popular
                                                    </span>
                                                </div>
                                            )}
                                            
                                            <h3 className="text-xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                                            <div className="flex items-baseline gap-1 mb-6">
                                                <span className="text-4xl font-extrabold text-gray-900">{plan.price}</span>
                                                <span className="text-sm font-medium text-gray-500">{plan.interval}</span>
                                            </div>

                                            <ul className="space-y-4 mb-8 flex-1">
                                                {plan.features.map((feature) => (
                                                    <li key={feature} className="flex items-start gap-3">
                                                        <svg className="w-5 h-5 text-emerald-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                                        </svg>
                                                        <span className="text-sm text-gray-600">{feature}</span>
                                                    </li>
                                                ))}
                                            </ul>

                                            <button
                                                onClick={() => handleCheckout(plan.planEnum)}
                                                disabled={billingLoading}
                                                className={`w-full py-3 px-4 rounded-lg font-medium text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 ${
                                                    plan.popular 
                                                        ? 'bg-indigo-600 text-white hover:bg-indigo-700' 
                                                        : 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100'
                                                } disabled:opacity-50`}
                                            >
                                                {billingLoading ? 'Processing...' : `Upgrade to ${plan.name}`}
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
}