// client/src/pages/DocumentUploadPage.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import documentService from '../services/documentService';

const DocumentUploadPage = () => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [category, setCategory] = useState('');
    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const categories = [
        'Visi, Misi, Tujuan, Strategi',
        'Tata Pamong, Tata Kelola, Kerjasama',
        'Mahasiswa',
        'Sumber Daya Manusia',
        'Keuangan, Sarana, Prasarana',
        'Pendidikan',
        'Penelitian',
        'Pengabdian kepada Masyarakat',
        'Luaran dan Capaian Tridharma',
        'Lain-lain'
    ];

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');
        setError('');

        if (!title || !category || !file) {
            setError('Judul, kategori, dan file wajib diisi.');
            setLoading(false);
            return;
        }

        const formData = new FormData();
        formData.append('title', title);
        formData.append('description', description);
        formData.append('category', category);
        formData.append('document', file);

        try {
            const response = await documentService.uploadDocument(formData);
            setMessage(response.message);
            setTitle('');
            setDescription('');
            setCategory('');
            setFile(null);
        } catch (err) {
            console.error("Error uploading document:", err);
            setError(err.response?.data?.message || 'Unggah file gagal. Mohon coba lagi.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="upload-container" style={{ padding: '20px', maxWidth: '600px', margin: '0 auto', fontFamily: 'Arial, sans-serif', backgroundColor: '#fff', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
            <h2 style={{ color: '#333', textAlign: 'center', marginBottom: '30px' }}>Unggah Dokumen Baru</h2>
            {loading && <div style={{ color: '#007bff', textAlign: 'center', marginBottom: '15px' }}>Mengunggah...</div>}
            {message && <div style={{ color: '#28a745', backgroundColor: '#d4edda', border: '1px solid #c3e6cb', padding: '10px', borderRadius: '4px', marginBottom: '15px' }}>{message}</div>}
            {error && <div style={{ color: 'red', backgroundColor: '#ffe0e0', border: '1px solid red', padding: '10px', borderRadius: '4px', marginBottom: '15px' }}>{error}</div>}

            <form onSubmit={handleSubmit}>
                <div className="form-group" style={{ marginBottom: '15px' }}>
                    <label htmlFor="title" style={{ display: 'block', marginBottom: '5px', color: '#555' }}>Judul Dokumen:</label>
                    <input
                        type="text"
                        id="title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        style={{ width: 'calc(100% - 22px)', padding: '10px', border: '1px solid #ddd', borderRadius: '4px', fontSize: '1em' }}
                        required
                    />
                </div>
                <div className="form-group" style={{ marginBottom: '15px' }}>
                    <label htmlFor="description" style={{ display: 'block', marginBottom: '5px', color: '#555' }}>Deskripsi:</label>
                    <textarea
                        id="description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        rows="4"
                        style={{ width: 'calc(100% - 22px)', padding: '10px', border: '1px solid #ddd', borderRadius: '4px', fontSize: '1em', resize: 'vertical' }}
                    ></textarea>
                </div>
                <div className="form-group" style={{ marginBottom: '15px' }}>
                    <label htmlFor="category" style={{ display: 'block', marginBottom: '5px', color: '#555' }}>Kategori:</label>
                    <select
                        id="category"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '4px', fontSize: '1em' }}
                        required
                    >
                        <option value="">Pilih Kategori</option>
                        {categories.map(cat => (
                            <option key={cat} value={cat}>{cat}</option>
                        ))}
                    </select>
                </div>
                <div className="form-group" style={{ marginBottom: '20px' }}>
                    <label htmlFor="file" style={{ display: 'block', marginBottom: '5px', color: '#555' }}>Pilih File:</label>
                    <input
                        type="file"
                        id="file"
                        onChange={(e) => setFile(e.target.files[0])}
                        style={{ width: '100%' }}
                        required
                    />
                </div>
                <button type="submit" disabled={loading} style={{
                    width: '100%',
                    padding: '12px',
                    backgroundColor: loading ? '#6c757d' : '#007bff',
                    color: 'white',
                    border: 'none',
                    borderRadius: '5px',
                    fontSize: '1.1em',
                    cursor: loading ? 'not-allowed' : 'pointer',
                    transition: 'background-color 0.3s ease'
                }}>
                    {loading ? 'Mengunggah...' : 'Unggah Dokumen'}
                </button>
            </form>
        </div>
    );
};

export default DocumentUploadPage;