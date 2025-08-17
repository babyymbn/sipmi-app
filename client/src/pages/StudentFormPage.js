// client/src/pages/StudentFormPage.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import studentService from '../services/studentService';

const StudentFormPage = () => {
    const [nim, setNim] = useState('');
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [prodi, setProdi] = useState('');
    const [angkatan, setAngkatan] = useState('');
    const [status, setStatus] = useState('Aktif');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const prodiOptions = ['Informatika', 'Sistem Informasi', 'Manajemen', 'Akuntansi', 'Ilmu Komunikasi', 'Ilmu Komputer', 'Teknik Sipil', 'Sastra Inggris' ];
    const statusOptions = ['Aktif', 'Cuti', 'Lulus', 'Keluar'];

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            await studentService.createStudent({ nim, name, email, prodi, angkatan: parseInt(angkatan), status });
            alert('Mahasiswa berhasil ditambahkan!');
            navigate('/students');
        } catch (err) {
            console.error("Error creating student:", err);
            setError(err.response?.data?.message || 'Gagal menambahkan mahasiswa.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto', fontFamily: 'Arial, sans-serif', backgroundColor: '#fff', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0 0 0 / 10%)' }}>
            <h2 style={{ color: '#333', textAlign: 'center', marginBottom: '30px' }}>Tambah Mahasiswa Baru</h2>
            {loading && <div style={{ color: '#007bff', textAlign: 'center', marginBottom: '15px' }}>Memproses...</div>}
            {error && <div style={{ color: 'red', backgroundColor: '#ffe0e0', padding: '10px', borderRadius: '4px', marginBottom: '15px' }}>{error}</div>}

            <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: '15px' }}>
                    <label style={{ display: 'block', marginBottom: '5px', color: '#555' }}>NIM:</label>
                    <input type="text" value={nim} onChange={(e) => setNim(e.target.value)} required style={{ width: 'calc(100% - 22px)', padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}/>
                </div>
                <div style={{ marginBottom: '15px' }}>
                    <label style={{ display: 'block', marginBottom: '5px', color: '#555' }}>Nama:</label>
                    <input type="text" value={name} onChange={(e) => setName(e.target.value)} required style={{ width: 'calc(100% - 22px)', padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}/>
                </div>
                <div style={{ marginBottom: '15px' }}>
                    <label style={{ display: 'block', marginBottom: '5px', color: '#555' }}>Email:</label>
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required style={{ width: 'calc(100% - 22px)', padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}/>
                </div>
                <div style={{ marginBottom: '15px' }}>
                    <label style={{ display: 'block', marginBottom: '5px', color: '#555' }}>Program Studi:</label>
                    <select value={prodi} onChange={(e) => setProdi(e.target.value)} required style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}>
                        <option value="">Pilih Program Studi</option>
                        {prodiOptions.map(p => <option key={p} value={p}>{p}</option>)}
                    </select>
                </div>
                <div style={{ marginBottom: '15px' }}>
                    <label style={{ display: 'block', marginBottom: '5px', color: '#555' }}>Angkatan:</label>
                    <input type="number" value={angkatan} onChange={(e) => setAngkatan(e.target.value)} required style={{ width: 'calc(100% - 22px)', padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}/>
                </div>
                <div style={{ marginBottom: '20px' }}>
                    <label style={{ display: 'block', marginBottom: '5px', color: '#555' }}>Status:</label>
                    <select value={status} onChange={(e) => setStatus(e.target.value)} required style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}>
                        {statusOptions.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                </div>
                <button type="submit" disabled={loading} style={{
                    width: '100%', padding: '12px', backgroundColor: loading ? '#6c757d' : '#28a745', color: 'white', border: 'none', borderRadius: '5px', fontSize: '1.1em', cursor: loading ? 'not-allowed' : 'pointer'
                }}>
                    {loading ? 'Menambahkan...' : 'Simpan'}
                </button>
            </form>
        </div>
    );
};

export default StudentFormPage;