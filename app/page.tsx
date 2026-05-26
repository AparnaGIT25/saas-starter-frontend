'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '@/context/AuthContext';

export default function LandingPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [billing, setBilling] = useState<'monthly' | 'yearly'>('monthly');

  // Only redirect if CONFIRMED logged in — not during loading
  useEffect(() => {
    if (!loading && user) {
      router.push('/dashboard');
    }
  }, [user, loading]);

  // Show landing page while auth is loading
  // Never show a blank screen or redirect prematurely
  const prices = {
    monthly: { pro: '$29', enterprise: '$99' },
    yearly: { pro: '$23', enterprise: '$79' },
  };

  const features = [
    { icon: '🔐', title: 'JWT Auth', desc: 'Secure login with bcrypt hashing and protected routes', color: 'rgba(83,74,183,0.12)', border: 'rgba(83,74,183,0.2)' },
    { icon: '🏢', title: 'Multi-tenant', desc: 'Complete data isolation between organizations', color: 'rgba(29,158,117,0.12)', border: 'rgba(29,158,117,0.2)' },
    { icon: '🛡️', title: 'RBAC', desc: 'Owner, Admin, Member roles with route-level guards', color: 'rgba(239,159,39,0.12)', border: 'rgba(239,159,39,0.2)' },
    { icon: '💳', title: 'Stripe billing', desc: 'Subscriptions, webhooks, and billing portal', color: 'rgba(29,100,180,0.12)', border: 'rgba(29,100,180,0.2)' },
    { icon: '✉️', title: 'Email invites', desc: 'Secure token-based team invites with expiry', color: 'rgba(212,83,126,0.12)', border: 'rgba(212,83,126,0.2)' },
    { icon: '🚀', title: 'Deploy ready', desc: 'Vercel + Railway one-click deployment', color: 'rgba(99,153,34,0.12)', border: 'rgba(99,153,34,0.2)' },
  ];

  return (
    <div style={{ background: '#0a0a0f', minHeight: '100vh' }}>

      {/* Navbar */}
      <motion.nav
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
          background: 'rgba(10,10,15,0.85)',
          backdropFilter: 'blur(12px)',
          borderBottom: '0.5px solid rgba(255,255,255,0.07)',
        }}
      >
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '14px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ width: 28, height: 28, background: '#534AB7', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, color: '#EEEDFE' }}>S</div>
            <span style={{ fontSize: 14, fontWeight: 500, color: '#fff' }}>SaaS Starter</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 32, position: 'absolute', left: '50%', transform: 'translateX(-50%)' }}>
            <a href="#features" style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)', textDecoration: 'none', transition: 'color 0.2s' }}
              onMouseEnter={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.9)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.5)')}>
              Features
            </a>
            <a href="#pricing" style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)', textDecoration: 'none', transition: 'color 0.2s' }}
              onMouseEnter={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.9)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.5)')}>
              Pricing
            </a>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <Link href="/login" style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)', textDecoration: 'none', transition: 'color 0.2s' }}>
              Sign in
            </Link>
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Link href="/register" style={{
                background: '#534AB7', color: '#EEEDFE', fontSize: 13, fontWeight: 500,
                padding: '8px 18px', borderRadius: 9, textDecoration: 'none',
                border: '0.5px solid rgba(127,119,221,0.4)',
              }}>
                Get started free
              </Link>
            </motion.div>
          </div>
        </div>
      </motion.nav>

      {/* Hero */}
      <section style={{ paddingTop: 140, paddingBottom: 80, textAlign: 'center', padding: '140px 24px 80px' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              background: 'rgba(255,255,255,0.04)',
              border: '0.5px solid rgba(255,255,255,0.1)',
              borderRadius: 20, padding: '5px 14px',
              fontSize: 12, color: 'rgba(255,255,255,0.5)',
              marginBottom: 32,
            }}
          >
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#1D9E75', display: 'inline-block', animation: 'pulse 2s infinite' }}></span>
            Now in public beta — 200+ teams onboarded
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{ fontSize: 'clamp(36px, 6vw, 64px)', fontWeight: 700, color: '#fff', lineHeight: 1.15, marginBottom: 20, maxWidth: 700, margin: '0 auto 20px' }}
          >
            The SaaS infrastructure{' '}
            <span style={{ color: '#7F77DD' }}>your team actually needs</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            style={{ fontSize: 17, color: 'rgba(255,255,255,0.4)', maxWidth: 500, margin: '0 auto 36px', lineHeight: 1.75 }}
          >
            Multi-tenant workspaces, role-based access, Stripe billing, and team invites — all wired up and production ready.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, marginBottom: 64 }}
          >
            <motion.div whileHover={{ scale: 1.04, y: -1 }} whileTap={{ scale: 0.97 }}>
              <Link href="/register" style={{
                background: '#534AB7', color: '#EEEDFE',
                padding: '12px 28px', borderRadius: 12, fontWeight: 600,
                fontSize: 15, textDecoration: 'none',
                border: '0.5px solid rgba(127,119,221,0.5)',
                display: 'inline-block',
              }}>
                Start for free
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.04, y: -1 }} whileTap={{ scale: 0.97 }}>
              <Link href="/login" style={{
                color: 'rgba(255,255,255,0.6)',
                padding: '12px 28px', borderRadius: 12, fontWeight: 500,
                fontSize: 15, textDecoration: 'none',
                border: '0.5px solid rgba(255,255,255,0.1)',
                display: 'inline-block',
                background: 'rgba(255,255,255,0.03)',
              }}>
                Sign in →
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Dashboard mockup */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          style={{ maxWidth: 700, margin: '0 auto' }}
        >
          <div style={{
            background: '#0f0f18',
            border: '0.5px solid rgba(255,255,255,0.1)',
            borderRadius: 16, padding: 16,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 12 }}>
              <div style={{ display: 'flex', gap: 5 }}>
                {['#EF4444', '#F59E0B', '#22C55E'].map(c => (
                  <div key={c} style={{ width: 11, height: 11, borderRadius: '50%', background: c }}></div>
                ))}
              </div>
              <div style={{ flex: 1, background: 'rgba(255,255,255,0.06)', border: '0.5px solid rgba(255,255,255,0.08)', borderRadius: 6, padding: '4px 12px' }}>
                <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.25)' }}>app.saas-starter.com/dashboard</span>
              </div>
            </div>
            <div style={{ background: '#131320', borderRadius: 10, overflow: 'hidden', border: '0.5px solid rgba(255,255,255,0.06)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4, padding: '10px 14px', borderBottom: '0.5px solid rgba(255,255,255,0.05)' }}>
                {['Dashboard', 'Members', 'Billing', 'Settings'].map((item, i) => (
                  <div key={item} style={{
                    padding: '5px 12px', borderRadius: 7, fontSize: 11, fontWeight: 500, cursor: 'pointer',
                    background: i === 0 ? 'rgba(83,74,183,0.2)' : 'transparent',
                    color: i === 0 ? '#AFA9EC' : 'rgba(255,255,255,0.35)',
                    border: i === 0 ? '0.5px solid rgba(83,74,183,0.3)' : 'none',
                  }}>{item}</div>
                ))}
                <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 6 }}>
                  <div style={{ width: 22, height: 22, borderRadius: '50%', background: 'rgba(83,74,183,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 9, color: '#AFA9EC' }}>A</div>
                  <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)' }}>Alice Owner</span>
                </div>
              </div>
              <div style={{ padding: 14, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, marginBottom: 10 }}>
                {[
                  { label: 'Organization', value: 'Acme Corp', sub: '● Active', subColor: '#1D9E75' },
                  { label: 'Members', value: '12', sub: '+3 this month', subColor: 'rgba(255,255,255,0.3)' },
                  { label: 'Plan', value: 'PRO', sub: '★ Renews Jan 1', subColor: '#7F77DD' },
                ].map(s => (
                  <div key={s.label} style={{ background: 'rgba(255,255,255,0.04)', borderRadius: 8, padding: 10 }}>
                    <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.3)', marginBottom: 4 }}>{s.label}</div>
                    <div style={{ fontSize: 15, fontWeight: 500, color: '#fff', marginBottom: 3 }}>{s.value}</div>
                    <div style={{ fontSize: 9, color: s.subColor }}>{s.sub}</div>
                  </div>
                ))}
              </div>
              <div style={{ padding: '0 14px 14px' }}>
                {[
                  { name: 'Alice Owner', email: 'alice@acme.com', role: 'OWNER', roleColor: '#EF9F27', roleBg: 'rgba(239,159,39,0.12)' },
                  { name: 'Bob Admin', email: 'bob@acme.com', role: 'ADMIN', roleColor: '#AFA9EC', roleBg: 'rgba(83,74,183,0.12)' },
                  { name: 'Carol Smith', email: 'carol@acme.com', role: 'MEMBER', roleColor: 'rgba(255,255,255,0.4)', roleBg: 'rgba(255,255,255,0.06)' },
                ].map(m => (
                  <div key={m.email} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '7px 0', borderBottom: '0.5px solid rgba(255,255,255,0.04)' }}>
                    <div style={{ width: 24, height: 24, borderRadius: '50%', background: m.roleBg, color: m.roleColor, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 9, fontWeight: 500 }}>
                      {m.name[0]}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 11, fontWeight: 500, color: 'rgba(255,255,255,0.75)' }}>{m.name}</div>
                      <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.3)' }}>{m.email}</div>
                    </div>
                    <div style={{ fontSize: 9, padding: '2px 7px', borderRadius: 8, background: m.roleBg, color: m.roleColor, border: `0.5px solid ${m.roleColor}30` }}>{m.role}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Features */}
      <section id="features" style={{ padding: '80px 24px', background: 'rgba(255,255,255,0.01)' }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            style={{ textAlign: 'center', marginBottom: 48 }}
          >
            <h2 style={{ fontSize: 32, fontWeight: 600, color: '#fff', marginBottom: 10 }}>Everything you need to ship</h2>
            <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.4)' }}>Production-grade features built in from day one</p>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
                whileHover={{ y: -4, borderColor: 'rgba(255,255,255,0.15)' }}
                style={{
                  background: f.color,
                  border: `0.5px solid ${f.border}`,
                  borderRadius: 14, padding: 20, cursor: 'default',
                  transition: 'border-color 0.25s ease',
                }}
              >
                <div style={{ fontSize: 22, marginBottom: 10 }}>{f.icon}</div>
                <div style={{ fontSize: 13, fontWeight: 500, color: '#fff', marginBottom: 6 }}>{f.title}</div>
                <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', lineHeight: 1.6 }}>{f.desc}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" style={{ padding: '80px 24px' }}>
        <div style={{ maxWidth: 800, margin: '0 auto', textAlign: 'center' }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 style={{ fontSize: 32, fontWeight: 600, color: '#fff', marginBottom: 10 }}>Simple pricing</h2>
            <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.4)', marginBottom: 32 }}>No hidden fees. Cancel anytime.</p>

            {/* Toggle */}
            <div style={{ display: 'inline-flex', background: 'rgba(255,255,255,0.05)', border: '0.5px solid rgba(255,255,255,0.08)', borderRadius: 12, padding: 4, marginBottom: 40 }}>
              {(['monthly', 'yearly'] as const).map((type) => (
                <motion.button
                  key={type}
                  onClick={() => setBilling(type)}
                  whileTap={{ scale: 0.97 }}
                  style={{
                    padding: '7px 20px', borderRadius: 9, fontSize: 12, fontWeight: 500, border: 'none', cursor: 'pointer',
                    background: billing === type ? '#534AB7' : 'transparent',
                    color: billing === type ? '#EEEDFE' : 'rgba(255,255,255,0.4)',
                    transition: 'all 0.2s cubic-bezier(0.4,0,0.2,1)',
                  }}
                >
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                  {type === 'yearly' && <span style={{ color: billing === 'yearly' ? '#86efac' : '#1D9E75', marginLeft: 6 }}>-20%</span>}
                </motion.button>
              ))}
            </div>
          </motion.div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
            {[
              {
                name: 'FREE', price: '$0', desc: 'For solo builders',
                features: ['Up to 3 members', 'Basic features'], missing: ['Priority support'],
                style: { background: '#0f0f18', border: '0.5px solid rgba(255,255,255,0.08)' },
              },
              {
                name: 'PRO', price: prices[billing].pro, desc: 'For growing teams',
                features: ['Up to 20 members', 'All features', 'Priority support'], missing: [],
                style: { background: 'rgba(83,74,183,0.12)', border: '1.5px solid rgba(83,74,183,0.4)' },
                featured: true,
              },
              {
                name: 'ENTERPRISE', price: prices[billing].enterprise, desc: 'For large orgs',
                features: ['Unlimited members', 'All features', 'Dedicated support'], missing: [],
                style: { background: '#0f0f18', border: '0.5px solid rgba(255,255,255,0.08)' },
              },
            ].map((plan, i) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                whileHover={{ y: -6 }}
                style={{ ...plan.style, borderRadius: 16, padding: 24, textAlign: 'left', position: 'relative', cursor: 'default' }}
              >
                {(plan as any).featured && (
                  <div style={{ position: 'absolute', top: -12, left: '50%', transform: 'translateX(-50%)', background: 'rgba(239,159,39,0.15)', border: '0.5px solid rgba(239,159,39,0.3)', color: '#EF9F27', fontSize: 9, fontWeight: 500, padding: '3px 12px', borderRadius: 20, whiteSpace: 'nowrap' }}>
                    Most popular
                  </div>
                )}
                <div style={{ fontSize: 10, fontWeight: 500, color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8 }}>{plan.name}</div>
                <div style={{ fontSize: 36, fontWeight: 600, color: '#fff', marginBottom: 4 }}>{plan.price}<span style={{ fontSize: 13, fontWeight: 400, color: 'rgba(255,255,255,0.3)' }}>/mo</span></div>
                <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)', marginBottom: 18 }}>{plan.desc}</div>
                {plan.features.map(f => (
                  <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, color: 'rgba(255,255,255,0.6)', marginBottom: 8 }}>
                    <span style={{ color: '#1D9E75', fontSize: 11 }}>✓</span> {f}
                  </div>
                ))}
                {plan.missing.map(f => (
                  <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, color: 'rgba(255,255,255,0.2)', marginBottom: 8 }}>
                    <span style={{ fontSize: 11 }}>✗</span> {f}
                  </div>
                ))}
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} style={{ marginTop: 20 }}>
                  <Link href="/register" style={{
                    display: 'block', textAlign: 'center', padding: '9px 0', borderRadius: 9, fontSize: 12, fontWeight: 500, textDecoration: 'none',
                    background: (plan as any).featured ? '#534AB7' : 'rgba(255,255,255,0.06)',
                    color: (plan as any).featured ? '#EEEDFE' : 'rgba(255,255,255,0.5)',
                    border: (plan as any).featured ? '0.5px solid rgba(127,119,221,0.4)' : '0.5px solid rgba(255,255,255,0.1)',
                  }}>
                    Get started
                  </Link>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        style={{ padding: '80px 24px', borderTop: '0.5px solid rgba(255,255,255,0.06)', textAlign: 'center' }}
      >
        <h2 style={{ fontSize: 28, fontWeight: 600, color: '#fff', marginBottom: 12 }}>Ready to ship your SaaS?</h2>
        <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.4)', marginBottom: 28 }}>Join hundreds of teams already building</p>
        <motion.div whileHover={{ scale: 1.04, y: -2 }} whileTap={{ scale: 0.97 }}>
          <Link href="/register" style={{
            display: 'inline-block', background: '#534AB7', color: '#EEEDFE',
            padding: '12px 32px', borderRadius: 12, fontWeight: 600, fontSize: 15, textDecoration: 'none',
            border: '0.5px solid rgba(127,119,221,0.4)',
          }}>
            Start building for free →
          </Link>
        </motion.div>
      </motion.section>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(1.3); }
        }
      `}</style>
    </div>
  );
}