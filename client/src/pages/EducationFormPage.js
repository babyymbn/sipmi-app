// client/src/pages/EducationFormPage.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import educationService from '../services/educationService';

const EducationFormPage = () => {
    const [courseCode, setCourseCode] = useState('');
    const [courseName, setCourseName] = useState('');
    const [sks, setSks] = useState('');
    const [prodi, setProdi] = useState('');
    const [semester, setSemester] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const prodiOptions = ['Informatika', 'Sistem Informasi', 'Manajemen', 'Akuntansi', 'Ilmu Komunikasi', 'Ilmu Komputer', 'Teknik Sipil', 'Sastra Inggris'];

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            await educationService.createEducation({ courseCode, courseName, sks: parseInt(sks), prodi, semester: parseInt(semester) });
            alert('Data pendidikan berhasil ditambahkan!');
            navigate('/education');
        } catch (err) {
            console.error("Error creating education data:", err);
            setError(err.response?.data?.message || 'Gagal menambahkan data pendidikan.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto', fontFamily: 'Arial, sans-serif', backgroundColor: '#fff', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
            <h2 style={{ color: '#333', textAlign: 'center', marginBottom: '30px' }}>Tambah Data Pendidikan</h2>
            {loading && <div style={{ color: '#007bff', textAlign: 'center', marginBottom: '15px' }}>Memproses...</div>}
            {error && <div style={{ color: 'red', backgroundColor: '#ffe0e0', border: '1px solid red', padding: '10px', borderRadius: '4px', marginBottom: '15px' }}>{error}</div>}

            <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: '15px' }}>
                    <label style={{ display: 'block', marginBottom: '5px', color: '#555' }}>Kode Mata Kuliah:</label>
                    <input type="text" value={courseCode} onChange={(e) => setCourseCode(e.target.value)} required style={{ width: 'calc(100% - 22px)', padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}/>
                </div>
                <div style={{ marginBottom: '15px' }}>
                    <label style={{ display: 'block', marginBottom: '5px', color: '#555' }}>Nama Mata Kuliah:</label>
                    <input type="text" value={courseName} onChange={(e) => setCourseName(e.target.value)} required style={{ width: 'calc(100% - 22px)', padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}/>
                </div>
                <div style={{ marginBottom: '15px' }}>
                    <label style={{ display: 'block', marginBottom: '5px', color: '#555' }}>SKS:</label>
                    <input type="number" value={sks} onChange={(e) => setSks(e.target.value)} required style={{ width: 'calc(100% - 22px)', padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}/>
                </div>
                <div style={{ marginBottom: '15px' }}>
                    <label style={{ display: 'block', marginBottom: '5px', color: '#555' }}>Program Studi:</label>
                    <select value={prodi} onChange={(e) => setProdi(e.target.value)} required style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}>
                        <option value="">Pilih Program Studi</option>
                        {prodiOptions.map(p => <option key={p} value={p}>{p}</option>)}
                    </select>
                </div>
                <div style={{ marginBottom: '20px' }}>
                    <label style={{ display: 'block', marginBottom: '5px', color: '#555' }}>Semester:</label>
                    <input type="number" value={semester} onChange={(e) => setSemester(e.target.value)} required style={{ width: 'calc(100% - 22px)', padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}/>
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

export default EducationFormPage;