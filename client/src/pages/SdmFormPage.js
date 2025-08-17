// client/src/pages/SdmFormPage.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import sdmService from '../services/sdmService';

const SdmFormPage = () => {
    const [nip, setNip] = useState('');
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [jabatan, setJabatan] = useState('');
    const [unit, setUnit] = useState('');
    const [jenis, setJenis] = useState('Dosen');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const jenisOptions = ['Dosen', 'Tenaga Kependidikan'];

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            await sdmService.createSdm({ nip, name, email, jabatan, unit, jenis });
            alert('Data SDM berhasil ditambahkan!');
            navigate('/sdm');
        } catch (err) {
            console.error("Error creating SDM:", err);
            setError(err.response?.data?.message || 'Gagal menambahkan data SDM.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto', fontFamily: 'Arial, sans-serif', backgroundColor: '#fff', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
            <h2 style={{ color: '#333', textAlign: 'center', marginBottom: '30px' }}>Tambah Data SDM</h2>
            {loading && <div style={{ color: '#007bff', textAlign: 'center', marginBottom: '15px' }}>Memproses...</div>}
            {error && <div style={{ color: 'red', backgroundColor: '#ffe0e0', padding: '10px', borderRadius: '4px', marginBottom: '15px' }}>{error}</div>}

            <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: '15px' }}>
                    <label style={{ display: 'block', marginBottom: '5px', color: '#555' }}>NIP/NIDN:</label>
                    <input type="text" value={nip} onChange={(e) => setNip(e.target.value)} required style={{ width: 'calc(100% - 22px)', padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}/>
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
                    <label style={{ display: 'block', marginBottom: '5px', color: '#555' }}>Jabatan:</label>
                    <input type="text" value={jabatan} onChange={(e) => setJabatan(e.target.value)} required style={{ width: 'calc(100% - 22px)', padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}/>
                </div>
                <div style={{ marginBottom: '15px' }}>
                    <label style={{ display: 'block', marginBottom: '5px', color: '#555' }}>Unit Kerja:</label>
                    <input type="text" value={unit} onChange={(e) => setUnit(e.target.value)} required style={{ width: 'calc(100% - 22px)', padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}/>
                </div>
                <div style={{ marginBottom: '20px' }}>
                    <label style={{ display: 'block', marginBottom: '5px', color: '#555' }}>Jenis SDM:</label>
                    <select value={jenis} onChange={(e) => setJenis(e.target.value)} required style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}>
                        {jenisOptions.map(j => <option key={j} value={j}>{j}</option>)}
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

export default SdmFormPage;