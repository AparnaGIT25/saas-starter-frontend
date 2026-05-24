'use client';
import {
    createContext,
    useContext,
    useState,
    useEffect,
    ReactNode,
} from 'react';
import Cookies from 'js-cookie';
import api from '@/lib/api';

interface Membership {
    organizationId: string;
    role: 'OWNER' | 'ADMIN' | 'MEMBER';
    organization: {
        id: string;
        name: string;
        slug: string;
    };
}

interface User {
    id: string;
    email: string;
    name: string | null;
    memberships: Membership[];
}

interface AuthContextType {
    user: User | null;
    loading: boolean;
    activeOrganizationId: string | null;
    activeRole: 'OWNER' | 'ADMIN' | 'MEMBER' | null;
    setActiveOrganizationId: (id: string | null) => void;
    login: (email: string, password: string) => Promise<void>;
    logout: () => void;
    refresh: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const [activeOrganizationId, _setActiveOrganizationId] = useState<string | null>(null);

    const setActiveOrganizationId = (id: string | null) => {
        _setActiveOrganizationId(id);
        if (id) {
            Cookies.set('activeOrganizationId', id, { expires: 365 });
        } else {
            Cookies.remove('activeOrganizationId');
        }
    };

    const refresh = async () => {
        try {
            const { data } = await api.get('/auth/me');
            setUser(data);

            // Automatically set active organization if none is selected
            const savedOrgId = Cookies.get('activeOrganizationId');
            if (savedOrgId && data.memberships?.some((m: Membership) => m.organizationId === savedOrgId)) {
                _setActiveOrganizationId(savedOrgId);
            } else if (data.memberships?.length > 0) {
                setActiveOrganizationId(data.memberships[0].organizationId);
            } else {
                setActiveOrganizationId(null);
            }
        } catch {
            setUser(null);
            setActiveOrganizationId(null);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        refresh();
    }, []);

    const login = async (email: string, password: string) => {
        const { data } = await api.post('/auth/login', { email, password });
        Cookies.set('token', data.access_token, { expires: 7 });
        await refresh();
    };

    const logout = () => {
        Cookies.remove('token');
        Cookies.remove('activeOrganizationId');
        setUser(null);
        setActiveOrganizationId(null);
        window.location.href = '/login';
    };

    const activeRole = user?.memberships?.find(m => m.organizationId === activeOrganizationId)?.role || null;

    return (
        <AuthContext.Provider value={{ user, loading, activeOrganizationId, activeRole, setActiveOrganizationId, login, logout, refresh }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
    return ctx;
};