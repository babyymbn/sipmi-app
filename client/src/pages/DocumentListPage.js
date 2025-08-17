// client/src/pages/DocumentListPage.js
import React, { useState, useEffect } from 'react';
import documentService from '../services/documentService';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const DocumentListPage = () => {
    const [documents, setDocuments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('');
    const [searchTerm, setSearchTerm] = useState('');
    const { currentUser } = useAuth();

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

    useEffect(() => {
        fetchDocuments();
    }, [selectedCategory, searchTerm]);

    const fetchDocuments = async () => {
        setLoading(true);
        setError('');
        try {
            const params = {};
            if (selectedCategory) params.category = selectedCategory;
            if (searchTerm) params.search = searchTerm;

            const response = await documentService.getDocuments(params);
            setDocuments(response.data);
        } catch (err) {
            console.error("Error fetching documents:", err);
            setError(err.response?.data?.message || 'Gagal memuat dokumen.');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Apakah Anda yakin ingin menghapus dokumen ini?')) {
            try {
                await documentService.deleteDocument(id);
                setDocuments(documents.filter(doc => doc._id !== id));
                alert('Dokumen berhasil dihapus.');
            } catch (err) {
                console.error("Error deleting document:", err);
                setError(err.response?.data?.message || 'Gagal menghapus dokumen.');
            }
        }
    };

    const handleDownload = async (id, filePath) => {
        try {
            const response = await documentService.downloadDocument(id);
            const url = window.URL.createObjectURL(new Blob([response.data]));
            const link = document.createElement('a');
            link.href = url;
            const fileName = filePath.split('\\').pop().split('/').pop();
            link.setAttribute('download', fileName || `dokumen_${id}`);
            document.body.appendChild(link);
            link.click();
            link.remove();
            window.URL.revokeObjectURL(url);
        } catch (err) {
            console.error("Error downloading document:", err);
            setError(err.response?.data?.message || 'Gagal mengunduh dokumen.');
        }
    };

    return (
        <div className="container mt-5">
            <h2 className="text-center mb-4 text-primary">Manajemen Dokumen SIPMI</h2>
            {error && <div className="alert alert-danger">{error}</div>}

            <div className="row mb-3">
                <div className="col-md-3">
                    <select
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        className="form-control"
                    >
                        <option value="">Semua Kategori</option>
                        {categories.map(cat => (
                            <option key={cat} value={cat}>{cat}</option>
                        ))}
                    </select>
                </div>
                <div className="col-md-6">
                    <input
                        type="text"
                        placeholder="Cari berdasarkan judul..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="form-control"
                    />
                </div>
                <div className="col-md-3 text-right">
                    {currentUser && (currentUser.role === 'admin' || currentUser.role === 'staff') && (
                        <Link to="/documents/upload" className="btn btn-success w-100">Unggah Dokumen Baru</Link>
                    )}
                </div>
            </div>

            {loading ? (
                <div className="text-center text-info">Memuat dokumen...</div>
            ) : documents.length === 0 ? (
                <div className="text-center text-muted">Tidak ada dokumen ditemukan.</div>
            ) : (
                <table className="table table-striped table-hover">
                    <thead className="bg-primary text-white">
                        <tr>
                            <th>Judul</th>
                            <th>Kategori</th>
                            <th>Diunggah Oleh</th>
                            <th>Tanggal</th>
                            <th className="text-center">Aksi</th>
                        </tr>
                    </thead>
                    <tbody>
                        {documents.map(doc => (
                            <tr key={doc._id}>
                                <td>{doc.title}</td>
                                <td>{doc.category}</td>
                                <td>{doc.uploadedBy ? doc.uploadedBy.username : 'N/A'}</td>
                                <td>{new Date(doc.createdAt).toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })}</td>
                                <td className="text-center">
                                    <button
                                        onClick={() => handleDownload(doc._id, doc.filePath)}
                                        className="btn btn-info btn-sm me-2"
                                    >Unduh</button>
                                    {currentUser && currentUser.role === 'admin' && (
                                        <button
                                            onClick={() => handleDelete(doc._id)}
                                            className="btn btn-danger btn-sm"
                                        >Hapus</button>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
};

export default DocumentListPage;