// client/src/pages/ResearchListPage.js
import React, { useState, useEffect } from 'react';
import researchService from '../services/researchService';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const ResearchListPage = () => {
    const [research, setResearch] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const { currentUser } = useAuth();

    useEffect(() => {
        fetchResearch();
    }, []);

    const fetchResearch = async () => {
        setLoading(true);
        try {
            const response = await researchService.getResearch();
            setResearch(response.data);
        } catch (err) {
            setError('Gagal memuat data penelitian.');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Apakah Anda yakin ingin menghapus data penelitian ini?')) {
            try {
                await researchService.deleteResearch(id);
                setResearch(research.filter(item => item._id !== id));
                alert('Data penelitian berhasil dihapus.');
            } catch (err) {
                setError('Gagal menghapus data penelitian.');
            }
        }
    };

    return (
        <div className="container mt-5">
            <h2 className="text-center mb-4 text-success">Data Penelitian</h2>
            {error && <div className="alert alert-danger">{error}</div>}

            <div className="d-flex justify-content-end mb-3">
                <Link to="/research/add" className="btn btn-success">Tambah Data Penelitian</Link>
            </div>

            {loading ? (
                <div className="text-center text-muted">Memuat data...</div>
            ) : research.length === 0 ? (
                <div className="text-center text-muted">Tidak ada data penelitian ditemukan.</div>
            ) : (
                <table className="table table-striped table-hover">
                    <thead className="bg-success text-white">
                        <tr>
                            <th>Judul</th>
                            <th>Peneliti</th>
                            <th>Tahun</th>
                            <th>Sumber Dana</th>
                            <th>URL Publikasi</th>
                            <th className="text-center">Aksi</th>
                        </tr>
                    </thead>
                    <tbody>
                        {research.map(item => (
                            <tr key={item._id}>
                                <td>{item.title}</td>
                                <td>{item.researcher}</td>
                                <td>{item.year}</td>
                                <td>{item.funding}</td>
                                <td>{item.publicationUrl}</td>
                                <td className="text-center">
                                    <button onClick={() => handleDelete(item._id)} className="btn btn-danger btn-sm">Hapus</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
};

export default ResearchListPage;