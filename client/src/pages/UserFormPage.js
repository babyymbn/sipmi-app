// client/src/pages/UserFormPage.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import userService from '../services/userService';

const UserFormPage = () => {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('staff');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            // Di sini, kita hanya fokus pada membuat user baru
            await userService.createUser({ username, email, password, role });
            alert('User berhasil ditambahkan!');
            navigate('/users'); // Kembali ke daftar pengguna
        } catch (err) {
            console.error("Error creating user:", err);
            setError(err.response?.data?.message || 'Gagal menambahkan user.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto', fontFamily: 'Arial, sans-serif', backgroundColor: '#fff', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
            <h2 style={{ color: '#333', textAlign: 'center', marginBottom: '30px' }}>Tambah User Baru</h2>
            {loading && <div style={{ color: '#007bff', textAlign: 'center', marginBottom: '15px' }}>Memproses...</div>}
            {error && <div style={{ color: 'red', backgroundColor: '#ffe0e0', border: '1px solid red', padding: '10px', borderRadius: '4px', marginBottom: '15px' }}>{error}</div>}

            <form onSubmit={handleSubmit}>
                <div className="form-group" style={{ marginBottom: '15px' }}>
                    <label htmlFor="username" style={{ display: 'block', marginBottom: '5px', color: '#555' }}>Username:</label>
                    <input type="text" id="username" value={username} onChange={(e) => setUsername(e.target.value)} required style={{ width: 'calc(100% - 22px)', padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}/>
                </div>
                <div className="form-group" style={{ marginBottom: '15px' }}>
                    <label htmlFor="email" style={{ display: 'block', marginBottom: '5px', color: '#555' }}>Email:</label>
                    <input type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} required style={{ width: 'calc(100% - 22px)', padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}/>
                </div>
                <div className="form-group" style={{ marginBottom: '15px' }}>
                    <label htmlFor="password" style={{ display: 'block', marginBottom: '5px', color: '#555' }}>Password:</label>
                    <input type="password" id="password" value={password} onChange={(e) => setPassword(e.target.value)} required style={{ width: 'calc(100% - 22px)', padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}/>
                </div>
                <div className="form-group" style={{ marginBottom: '20px' }}>
                    <label htmlFor="role" style={{ display: 'block', marginBottom: '5px', color: '#555' }}>Peran:</label>
                    <select id="role" value={role} onChange={(e) => setRole(e.target.value)} style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}>
                        <option value="staff">Staff</option>
                        <option value="auditor">Auditor</option>
                        <option value="admin">Admin</option>
                    </select>
                </div>
                <button type="submit" disabled={loading} style={{
                    width: '100%', padding: '12px', backgroundColor: loading ? '#6c757d' : '#28a745', color: 'white', border: 'none', borderRadius: '5px', fontSize: '1.1em', cursor: loading ? 'not-allowed' : 'pointer'
                }}>
                    {loading ? 'Menambahkan...' : 'Simpan User'}
                </button>
            </form>
        </div>
    );
};

export default UserFormPage;