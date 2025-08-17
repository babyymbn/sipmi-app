// client/src/services/userService.js
import api from './api';

const getUsers = () => {
    return api.get('/users');
};

const getUserById = (id) => {
    return api.get(`/users/${id}`);
};

const createUser = (userData) => {
    return api.post('/users', userData);
};

const updateUser = (id, userData) => {
    return api.put(`/users/${id}`, userData);
};

const deleteUser = (id) => {
    return api.delete(`/users/${id}`);
};

export default {
    getUsers,
    getUserById,
    createUser,
    updateUser,
    deleteUser,
};