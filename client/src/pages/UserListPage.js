// client/src/pages/UserListPage.js
import React, { useState, useEffect } from 'react';
import userService from '../services/userService';
import { Link } from 'react-router-dom';

const UserListPage = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        setLoading(true);
        setError('');
        try {
            const response = await userService.getUsers();
            setUsers(response.data);
        } catch (err) {
            setError(err.response?.data?.message || 'Gagal memuat daftar user.');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Apakah Anda yakin ingin menghapus user ini?')) {
            try {
                await userService.deleteUser(id);
                setUsers(users.filter(user => user._id !== id));
                alert('User berhasil dihapus.');
            } catch (err) {
                setError(err.response?.data?.message || 'Gagal menghapus user.');
            }
        }
    };

    return (
        <div className="container mt-5">
            <h2 className="text-center mb-4 text-secondary">Manajemen Pengguna</h2>
            {error && <div className="alert alert-danger">{error}</div>}

            <div className="d-flex justify-content-end mb-3">
                <Link to="/users/add" className="btn btn-success">Tambah User Baru</Link>
            </div>

            {loading ? (
                <div className="text-center text-muted">Memuat daftar user...</div>
            ) : users.length === 0 ? (
                <div className="text-center text-muted">Tidak ada user ditemukan.</div>
            ) : (
                <table className="table table-striped table-hover">
                    <thead className="bg-secondary text-white">
                        <tr>
                            <th>Username</th>
                            <th>Email</th>
                            <th>Peran</th>
                            <th className="text-center">Aksi</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map(user => (
                            <tr key={user._id}>
                                <td>{user.username}</td>
                                <td>{user.email}</td>
                                <td className="text-capitalize">{user.role}</td>
                                <td className="text-center">
                                    <button onClick={() => handleDelete(user._id)} className="btn btn-danger btn-sm">Hapus</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
};

export default UserListPage;