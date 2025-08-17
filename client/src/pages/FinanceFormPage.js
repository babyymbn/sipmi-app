// client/src/pages/FinanceFormPage.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import financeService from '../services/financeService';

const FinanceFormPage = () => {
    // PASTIKAN SEMUA STATE DI SINI
    const [item, setItem] = useState('');
    const [description, setDescription] = useState('');
    const [category, setCategory] = useState('');
    const [value, setValue] = useState('');
    const [year, setYear] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const categoryOptions = ['Keuangan', 'Sarana', 'Prasarana'];

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            await financeService.createFinance({ item, description, category, value: parseInt(value), year: parseInt(year) });
            alert('Data berhasil ditambahkan!');
            navigate('/finance');
        } catch (err) {
            console.error("Error creating data:", err);
            setError(err.response?.data?.message || 'Gagal menambahkan data.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto', fontFamily: 'Arial, sans-serif', backgroundColor: '#fff', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
            <h2 style={{ color: '#333', textAlign: 'center', marginBottom: '30px' }}>Tambah Data Keuangan, Sarana & Prasarana</h2>
            {loading && <div style={{ color: '#007bff', textAlign: 'center', marginBottom: '15px' }}>Memproses...</div>}
            {error && <div style={{ color: 'red', backgroundColor: '#ffe0e0', border: '1px solid red', padding: '10px', borderRadius: '4px', marginBottom: '15px' }}>{error}</div>}

            <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: '15px' }}>
                    <label style={{ display: 'block', marginBottom: '5px', color: '#555' }}>Item:</label>
                    <input type="text" value={item} onChange={(e) => setItem(e.target.value)} required style={{ width: 'calc(100% - 22px)', padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}/>
                </div>
                <div style={{ marginBottom: '15px' }}>
                    <label style={{ display: 'block', marginBottom: '5px', color: '#555' }}>Deskripsi:</label>
                    <textarea value={description} onChange={(e) => setDescription(e.target.value)} style={{ width: 'calc(100% - 22px)', padding: '10px', border: '1px solid #ddd', borderRadius: '4px', resize: 'vertical' }}/>
                </div>
                <div style={{ marginBottom: '15px' }}>
                    <label style={{ display: 'block', marginBottom: '5px', color: '#555' }}>Kategori:</label>
                    <select value={category} onChange={(e) => setCategory(e.target.value)} required style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}>
                        <option value="">Pilih Kategori</option>
                        {categoryOptions.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                </div>
                <div style={{ marginBottom: '15px' }}>
                    <label style={{ display: 'block', marginBottom: '5px', color: '#555' }}>Nilai (Rp):</label>
                    <input type="number" value={value} onChange={(e) => setValue(e.target.value)} required style={{ width: 'calc(100% - 22px)', padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}/>
                </div>
                <div style={{ marginBottom: '20px' }}>
                    <label style={{ display: 'block', marginBottom: '5px', color: '#555' }}>Tahun:</label>
                    <input type="number" value={year} onChange={(e) => setYear(e.target.value)} required style={{ width: 'calc(100% - 22px)', padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}/>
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

export default FinanceFormPage;