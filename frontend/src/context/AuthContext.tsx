import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { authAPI } from '../api';

interface User {
    id: string;
    email: string;
    full_name: string;
    role: string;
    avatar_url: string | null;
    bio: string | null;
    total_xp: number;
    current_level: number;
    is_active: boolean;
}

interface AuthContextType {
    user: User | null;
    loading: boolean;
    error: string | null;
    login: (email: string, password: string) => Promise<void>;
    register: (email: string, password: string, fullName: string, role: string) => Promise<void>;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        checkAuth();
    }, []);

    const checkAuth = async () => {
        const token = localStorage.getItem('tenx_access_token');
        if (!token) {
            setLoading(false);
            return;
        }
        try {
            const response = await authAPI.me();
            setUser(response.data);
        } catch {
            localStorage.removeItem('tenx_access_token');
            localStorage.removeItem('tenx_refresh_token');
        } finally {
            setLoading(false);
        }
    };

    const login = async (email: string, password: string) => {
        setError(null);
        try {
            const response = await authAPI.login({ email, password });
            localStorage.setItem('tenx_access_token', response.data.access_token);
            localStorage.setItem('tenx_refresh_token', response.data.refresh_token);
            const meResponse = await authAPI.me();
            setUser(meResponse.data);
        } catch (err: unknown) {
            const message = (err as { response?: { data?: { detail?: string } } })?.response?.data?.detail || 'Login failed';
            setError(message);
            throw err;
        }
    };

    const register = async (email: string, password: string, fullName: string, role: string) => {
        setError(null);
        try {
            await authAPI.register({ email, password, full_name: fullName, role });
            await login(email, password);
        } catch (err: unknown) {
            const message = (err as { response?: { data?: { detail?: string } } })?.response?.data?.detail || 'Registration failed';
            setError(message);
            throw err;
        }
    };

    const logout = () => {
        localStorage.removeItem('tenx_access_token');
        localStorage.removeItem('tenx_refresh_token');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, loading, error, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) throw new Error('useAuth must be used within an AuthProvider');
    return context;
}
