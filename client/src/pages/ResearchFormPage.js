// client/src/pages/ResearchFormPage.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import researchService from '../services/researchService';

const ResearchFormPage = () => {
    const [title, setTitle] = useState('');
    const [researcher, setResearcher] = useState('');
    const [year, setYear] = useState('');
    const [funding, setFunding] = useState('');
    const [publicationUrl, setPublicationUrl] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            await researchService.createResearch({ title, researcher, year: parseInt(year), funding, publicationUrl });
            alert('Data penelitian berhasil ditambahkan!');
            navigate('/research');
        } catch (err) {
            console.error("Error creating research data:", err);
            setError(err.response?.data?.message || 'Gagal menambahkan data penelitian.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto', fontFamily: 'Arial, sans-serif', backgroundColor: '#fff', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
            <h2 style={{ color: '#333', textAlign: 'center', marginBottom: '30px' }}>Tambah Data Penelitian</h2>
            {loading && <div style={{ color: '#007bff', textAlign: 'center', marginBottom: '15px' }}>Memproses...</div>}
            {error && <div style={{ color: 'red', backgroundColor: '#ffe0e0', border: '1px solid red', padding: '10px', borderRadius: '4px', marginBottom: '15px' }}>{error}</div>}

            <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: '15px' }}>
                    <label style={{ display: 'block', marginBottom: '5px', color: '#555' }}>Judul Penelitian:</label>
                    <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} required style={{ width: 'calc(100% - 22px)', padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}/>
                </div>
                <div style={{ marginBottom: '15px' }}>
                    <label style={{ display: 'block', marginBottom: '5px', color: '#555' }}>Peneliti:</label>
                    <input type="text" value={researcher} onChange={(e) => setResearcher(e.target.value)} required style={{ width: 'calc(100% - 22px)', padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}/>
                </div>
                <div style={{ marginBottom: '15px' }}>
                    <label style={{ display: 'block', marginBottom: '5px', color: '#555' }}>Tahun:</label>
                    <input type="number" value={year} onChange={(e) => setYear(e.target.value)} required style={{ width: 'calc(100% - 22px)', padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}/>
                </div>
                <div style={{ marginBottom: '15px' }}>
                    <label style={{ display: 'block', marginBottom: '5px', color: '#555' }}>Sumber Dana:</label>
                    <input type="text" value={funding} onChange={(e) => setFunding(e.target.value)} style={{ width: 'calc(100% - 22px)', padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}/>
                </div>
                <div style={{ marginBottom: '20px' }}>
                    <label style={{ display: 'block', marginBottom: '5px', color: '#555' }}>URL Publikasi:</label>
                    <input type="text" value={publicationUrl} onChange={(e) => setPublicationUrl(e.target.value)} style={{ width: 'calc(100% - 22px)', padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}/>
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

export default ResearchFormPage;