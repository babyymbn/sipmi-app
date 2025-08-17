// client/src/services/authService.js
import api from './api';

const login = async (username, password) => {
    const response = await api.post('/auth/login', { username, password });
    if (response.data.token) {
        localStorage.setItem('token', response.data.token);
    }
    return response.data;
};

const logout = () => {
    localStorage.removeItem('token');
};

const getCurrentUser = () => {
    const token = localStorage.getItem('token');
    if (token) {
        try {
            const base64Url = token.split('.')[1];
            const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
            const decoded = JSON.parse(window.atob(base64));
            return { id: decoded.id, role: decoded.role, username: decoded.username };
        } catch (e) {
            console.error("Error decoding token:", e);
            return null;
        }
    }
    return null;
};

const authService = {
    login,
    logout,
    getCurrentUser,
};

export default authService;