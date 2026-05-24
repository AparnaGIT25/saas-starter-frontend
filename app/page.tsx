'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';

export default function LandingPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [billing, setBilling] = useState<'monthly' | 'yearly'>('monthly');
  useEffect(() => {
    // If already logged in, skip landing → go to dashboard
    if (!loading && user) router.push('/dashboard');
  }, [user, loading]);

  const prices = {
    monthly: { pro: '$29', enterprise: '$99' },
    yearly: { pro: '$23', enterprise: '$79' },
  };

  const features = [
    {
      icon: '🔐',
      title: 'JWT Authentication',
      desc: 'Secure login with bcrypt hashing, refresh tokens, and protected routes',
      color: 'bg-brand-faint text-brand-muted',
    },
    {
      icon: '🏢',
      title: 'Multi-Tenant',
      desc: 'Complete data isolation between organizations out of the box',
      color: 'bg-emerald-500/10 text-emerald-400',
    },
    {
      icon: '🛡️',
      title: 'RBAC',
      desc: 'Owner, Admin, Member roles with route-level guards',
      color: 'bg-amber-500/10 text-amber-400',
    },
    {
      icon: '💳',
      title: 'Stripe Billing',
      desc: 'Subscriptions, webhooks, and billing portal all wired up',
      color: 'bg-blue-500/10 text-blue-400',
    },
    {
      icon: '✉️',
      title: 'Email Invites',
      desc: 'Secure token-based team invites with expiry and edge cases',
      color: 'bg-rose-500/10 text-rose-400',
    },
    {
      icon: '🚀',
      title: 'Deploy Ready',
      desc: 'Vercel + Railway deployment with environment management',
      color: 'bg-violet-500/10 text-violet-400',
    },
  ];

  return (
    <div className="min-h-screen bg-dark-bg text-white selection:bg-brand selection:text-white pb-20">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-dark-bg/80 backdrop-blur-md border-b border-dark-border">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-brand rounded-lg flex items-center justify-center">
              <span className="text-white text-xs font-bold">S</span>
            </div>
            <span className="font-semibold text-white/90">SaaS Starter</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm text-white/50 hover:text-white/90 transition">Features</a>
            <a href="#pricing" className="text-sm text-white/50 hover:text-white/90 transition">Pricing</a>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login" className="text-sm text-white/60 hover:text-white/90 transition">
              Sign in
            </Link>
            <Link
              href="/register"
              className="dark-btn"
            >
              Get started free
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-6 text-center">
        <div className="max-w-3xl mx-auto">
          {/* Live badge */}
          <div className="inline-flex items-center gap-2 bg-dark-surface border border-dark-border rounded-full px-4 py-1.5 text-sm text-white/60 mb-8">
            <span className="w-2 h-2 bg-emerald-500 rounded-full pulse-dot"></span>
            Now in public beta — 200+ teams onboarded
          </div>

          <h1 className="text-5xl md:text-6xl font-semibold text-white leading-tight mb-6">
            The SaaS infrastructure
            <br />
            <span className="text-brand-light">your team actually needs</span>
          </h1>

          <p className="text-xl text-white/40 max-w-2xl mx-auto mb-10 leading-relaxed">
            Multi-tenant workspaces, role-based access, Stripe billing, and team invites — all wired up and production ready.
          </p>

          <div className="flex items-center justify-center gap-4 mb-16">
            <Link
              href="/register"
              className="dark-btn px-8 py-3.5 text-lg"
            >
              Start for free
            </Link>
            <Link
              href="/login"
              className="dark-btn-ghost px-8 py-3.5 text-lg"
            >
              Sign in →
            </Link>
          </div>

          {/* Dashboard Preview */}
          <div className="bg-dark-surface rounded-2xl border border-dark-border p-4 text-left shadow-2xl">
            {/* Browser bar */}
            <div className="flex items-center gap-2 mb-4">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
              </div>
              <div className="flex-1 bg-dark-bg border border-dark-border rounded-md px-3 py-1 text-xs text-white/30">
                app.saas-starter.com/dashboard
              </div>
            </div>

            {/* Fake dashboard */}
            <div className="bg-dark-bg rounded-xl border border-dark-border overflow-hidden">
              {/* Nav */}
              <div className="flex items-center gap-1 px-4 py-3 border-b border-dark-border">
                {['Dashboard', 'Members', 'Billing', 'Settings'].map((item, i) => (
                  <div
                    key={item}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-default transition ${i === 0
                        ? 'bg-brand-faint text-brand-muted border border-brand-border'
                        : 'text-white/40'
                      }`}
                  >
                    {item}
                  </div>
                ))}
                <div className="ml-auto flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-brand-faint flex items-center justify-center text-xs font-medium text-brand-muted">
                    A
                  </div>
                  <span className="text-xs text-white/50">Alice Owner</span>
                </div>
              </div>

              {/* Stats */}
              <div className="p-4 grid grid-cols-3 gap-3 mb-3">
                {[
                  { label: 'Organization', value: 'Acme Corp', badge: '● Active', badgeColor: 'text-emerald-400' },
                  { label: 'Members', value: '12', badge: '+3 this month', badgeColor: 'text-white/30' },
                  { label: 'Plan', value: 'PRO', badge: '★ Renews Jan 1', badgeColor: 'text-brand-muted' },
                ].map((stat) => (
                  <div key={stat.label} className="bg-dark-surface rounded-xl p-3 border border-dark-border">
                    <div className="text-xs text-white/30 mb-1">{stat.label}</div>
                    <div className="text-base font-semibold text-white/90 mb-1">{stat.value}</div>
                    <div className={`text-[10px] ${stat.badgeColor}`}>{stat.badge}</div>
                  </div>
                ))}
              </div>

              {/* Members list preview */}
              <div className="px-4 pb-4">
                <div className="text-[10px] font-medium text-white/20 mb-2 uppercase tracking-wide">Team</div>
                {[
                  { name: 'Alice Owner', email: 'alice@acme.com', role: 'OWNER', color: 'bg-amber-500/10 text-amber-400 border border-amber-500/20', initials: 'AO' },
                  { name: 'Bob Admin', email: 'bob@acme.com', role: 'ADMIN', color: 'bg-brand-faint text-brand-muted border border-brand-border', initials: 'BA' },
                  { name: 'Carol Smith', email: 'carol@acme.com', role: 'MEMBER', color: 'bg-white/5 text-white/40 border border-white/10', initials: 'CS' },
                ].map((m) => (
                  <div key={m.email} className="flex items-center gap-3 py-2 border-b border-dark-border last:border-0">
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-semibold ${m.color}`}>
                      {m.initials}
                    </div>
                    <div className="flex-1">
                      <div className="text-xs font-medium text-white/80">{m.name}</div>
                      <div className="text-[10px] text-white/30">{m.email}</div>
                    </div>
                    <span className={`text-[9px] px-2 py-0.5 rounded-full font-medium ${m.color}`}>
                      {m.role}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 px-6 bg-dark-surface/50 border-y border-dark-border">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-semibold text-white mb-3">
              Everything you need to ship
            </h2>
            <p className="text-white/40 text-lg">
              Production-grade features built in from day one
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {features.map((f) => (
              <div
                key={f.title}
                className="dark-card p-6 cursor-default"
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl mb-4 ${f.color}`}>
                  {f.icon}
                </div>
                <div className="font-semibold text-white/90 mb-2">{f.title}</div>
                <div className="text-sm text-white/40 leading-relaxed">{f.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-semibold text-white mb-3">Simple pricing</h2>
          <p className="text-white/40 text-lg mb-8">No hidden fees. Cancel anytime.</p>

          {/* Toggle */}
          <div className="inline-flex bg-dark-surface border border-dark-border rounded-xl p-1 mb-10">
            <button
              onClick={() => setBilling('monthly')}
              className={`px-5 py-2 rounded-lg text-sm font-medium transition ${billing === 'monthly'
                  ? 'bg-brand text-white'
                  : 'text-white/40 hover:text-white/70'
                }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBilling('yearly')}
              className={`px-5 py-2 rounded-lg text-sm font-medium transition ${billing === 'yearly'
                  ? 'bg-brand text-white'
                  : 'text-white/40 hover:text-white/70'
                }`}
            >
              Yearly{' '}
              <span className={`${billing === 'yearly' ? 'text-emerald-300' : 'text-emerald-500'} font-semibold ml-1`}>-20%</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Free */}
            <div className="dark-card p-6 text-left flex flex-col">
              <div className="text-[10px] font-medium text-white/30 uppercase tracking-widest mb-2">Free</div>
              <div className="text-4xl font-semibold text-white mb-1">$0<span className="text-base font-normal text-white/30">/mo</span></div>
              <div className="text-sm text-white/40 mb-6">For solo builders</div>
              {['Up to 3 members', 'Basic features'].map((f) => (
                <div key={f} className="flex items-center gap-2 text-xs text-white/60 mb-2">
                  <span className="text-emerald-500 text-[10px]">✓</span> {f}
                </div>
              ))}
              <div className="flex items-center gap-2 text-xs text-white/20 mb-6 flex-1">
                <span className="text-[10px]">✗</span> Priority support
              </div>
              <Link href="/register" className="dark-btn-ghost w-full text-center mt-4">
                Get started free
              </Link>
            </div>

            {/* Pro */}
            <div className="dark-card p-6 text-left relative flex flex-col" style={{ background: 'rgba(83,74,183,0.12)', borderColor: 'rgba(83,74,183,0.35)' }}>
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber-500/20 text-amber-400 border border-amber-500/30 text-[9px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                Most popular
              </div>
              <div className="text-[10px] font-medium text-brand-muted uppercase tracking-widest mb-2">Pro</div>
              <div className="text-4xl font-semibold text-white mb-1">
                {prices[billing].pro}<span className="text-base font-normal text-white/50">/mo</span>
              </div>
              <div className="text-sm text-brand-light mb-6">For growing teams</div>
              {['Up to 20 members', 'All features', 'Priority support'].map((f) => (
                <div key={f} className="flex items-center gap-2 text-xs text-white/80 mb-2">
                  <span className="text-emerald-400 text-[10px]">✓</span> {f}
                </div>
              ))}
              <div className="mb-6 flex-1"></div>
              <Link href="/register" className="dark-btn w-full text-center mt-4">
                Get started
              </Link>
            </div>

            {/* Enterprise */}
            <div className="dark-card p-6 text-left flex flex-col">
              <div className="text-[10px] font-medium text-white/30 uppercase tracking-widest mb-2">Enterprise</div>
              <div className="text-4xl font-semibold text-white mb-1">
                {prices[billing].enterprise}<span className="text-base font-normal text-white/30">/mo</span>
              </div>
              <div className="text-sm text-white/40 mb-6">For large organizations</div>
              {['Unlimited members', 'All features', 'Dedicated support'].map((f) => (
                <div key={f} className="flex items-center gap-2 text-xs text-white/60 mb-2">
                  <span className="text-emerald-500 text-[10px]">✓</span> {f}
                </div>
              ))}
              <div className="mb-6 flex-1"></div>
              <Link href="/register" className="dark-btn-ghost w-full text-center mt-4">
                Contact sales
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-20 px-6 border-t border-dark-border text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-semibold text-white mb-4">
            Ready to ship your SaaS?
          </h2>
          <p className="text-white/40 mb-8 text-lg">
            Join hundreds of teams already building on SaaS Starter
          </p>
          <Link
            href="/register"
            className="dark-btn inline-block px-8 py-3.5 text-lg"
          >
            Start building for free →
          </Link>
        </div>
      </section>
    </div>
  );
}