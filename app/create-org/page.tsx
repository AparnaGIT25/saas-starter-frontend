'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import api from '@/lib/api';

export default function CreateOrgPage() {
    const [form, setForm] = useState({ name: '', slug: '' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            await api.post('/organizations', form);
            router.push('/dashboard');
        } catch (err: any) {
            setError(err.response?.data?.message || 'Failed to create organization');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ background: '#0a0a0f', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                style={{ width: '100%', maxWidth: 420 }}
            >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginBottom: 32 }}>
                    <div style={{ width: 30, height: 30, background: '#534AB7', borderRadius: 9, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700, color: '#EEEDFE' }}>S</div>
                    <span style={{ fontSize: 15, fontWeight: 500, color: '#fff' }}>SaaS Starter</span>
                </div>

                <div style={{ background: '#0f0f18', border: '0.5px solid rgba(255,255,255,0.08)', borderRadius: 16, padding: 28 }}>
                    <h1 style={{ fontSize: 20, fontWeight: 500, color: '#fff', marginBottom: 6 }}>Create your organization</h1>
                    <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)', marginBottom: 24 }}>Set up your team workspace</p>

                    {error && (
                        <motion.div
                            initial={{ opacity: 0, y: -5 }}
                            animate={{ opacity: 1, y: 0 }}
                            style={{ background: 'rgba(226,75,74,0.1)', border: '0.5px solid rgba(226,75,74,0.25)', color: '#f87171', fontSize: 12, padding: '10px 14px', borderRadius: 8, marginBottom: 16 }}
                        >
                            {error}
                        </motion.div>
                    )}

                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                        <div>
                            <label style={{ display: 'block', fontSize: 11, color: 'rgba(255,255,255,0.4)', marginBottom: 6 }}>Organization name</label>
                            <input
                                value={form.name}
                                onChange={(e) => setForm({
                                    ...form,
                                    name: e.target.value,
                                    slug: e.target.value.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, ''),
                                })}
                                className="dark-input"
                                placeholder="Acme Corp"
                                required
                            />
                        </div>
                        <div>
                            <label style={{ display: 'block', fontSize: 11, color: 'rgba(255,255,255,0.4)', marginBottom: 6 }}>Slug</label>
                            <input
                                value={form.slug}
                                onChange={(e) => setForm({ ...form, slug: e.target.value })}
                                className="dark-input"
                                placeholder="acme-corp"
                                required
                            />
                            <p style={{ fontSize: 10, color: 'rgba(255,255,255,0.2)', marginTop: 4 }}>Lowercase letters, numbers, and hyphens only</p>
                        </div>
                        <motion.button
                            type="submit"
                            disabled={loading}
                            whileHover={{ y: -1 }}
                            whileTap={{ scale: 0.98 }}
                            className="dark-btn"
                            style={{ marginTop: 4 }}
                        >
                            {loading ? 'Creating...' : 'Create organization →'}
                        </motion.button>
                    </form>
                </div>
            </motion.div>
        </div>
    );
}