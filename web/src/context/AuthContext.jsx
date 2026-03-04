import { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [admin, setAdmin] = useState(null);
    const [token, setToken] = useState(localStorage.getItem('admin_token'));
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (token) {
            axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
            // In a real app, verify token with backend here
            const savedAdmin = localStorage.getItem('admin_user');
            if (savedAdmin) setAdmin(JSON.parse(savedAdmin));
        }
        setLoading(false);
    }, [token]);

    const login = async (email, password) => {
        const res = await axios.post('/api/admin/login', { email, password });
        const { token, admin } = res.data;
        setToken(token);
        setAdmin(admin);
        localStorage.setItem('admin_token', token);
        localStorage.setItem('admin_user', JSON.stringify(admin));
        axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        return admin;
    };

    const logout = () => {
        setToken(null);
        setAdmin(null);
        localStorage.removeItem('admin_token');
        localStorage.removeItem('admin_user');
        delete axios.defaults.headers.common['Authorization'];
    };

    return (
        <AuthContext.Provider value={{ admin, token, login, logout, isAuthenticated: !!token, loading }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
