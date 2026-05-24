import axios from 'axios';
import Cookies from 'js-cookie';

const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL,
    headers: { 'Content-Type': 'application/json' },
});

// Automatically attach JWT token to every request
api.interceptors.request.use((config) => {
    const token = Cookies.get('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    const orgId = Cookies.get('activeOrganizationId');
    if (orgId) {
        config.headers['x-organization-id'] = orgId;
    }
    return config;
});

// Redirect to login if token expires or is invalid
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            Cookies.remove('token');
            if (
                typeof window !== 'undefined' &&
                !['/login', '/register', '/'].includes(window.location.pathname)
            ) {
                window.location.href = '/login';
            }
        }
        return Promise.reject(error);
    },
);

export default api;