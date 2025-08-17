// client/src/pages/CommunityServiceListPage.js
import React, { useState, useEffect } from 'react';
import communityServiceService from '../services/communityServiceService';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const CommunityServiceListPage = () => {
    const [communityService, setCommunityService] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const { currentUser } = useAuth();

    useEffect(() => {
        fetchCommunityService();
    }, []);

    const fetchCommunityService = async () => {
        setLoading(true);
        try {
            const response = await communityServiceService.getCommunityService();
            setCommunityService(response.data);
        } catch (err) {
            setError('Gagal memuat data pengabdian.');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Apakah Anda yakin ingin menghapus data pengabdian ini?')) {
            try {
                await communityServiceService.deleteCommunityService(id);
                setCommunityService(communityService.filter(item => item._id !== id));
                alert('Data pengabdian berhasil dihapus.');
            } catch (err) {
                setError('Gagal menghapus data pengabdian.');
            }
        }
    };

    return (
        <div className="container mt-5">
            <h2 className="text-center mb-4 text-info">Pengabdian kepada Masyarakat</h2>
            {error && <div className="alert alert-danger">{error}</div>}

            <div className="d-flex justify-content-end mb-3">
                <Link to="/community-service/add" className="btn btn-info">Tambah Data Pengabdian</Link>
            </div>

            {loading ? (
                <div className="text-center text-muted">Memuat data...</div>
            ) : communityService.length === 0 ? (
                <div className="text-center text-muted">Tidak ada data pengabdian ditemukan.</div>
            ) : (
                <table className="table table-striped table-hover">
                    <thead className="bg-info text-white">
                        <tr>
                            <th>Judul</th>
                            <th>Pelaksana</th>
                            <th>Tahun</th>
                            <th>Lokasi</th>
                            <th>Luaran</th>
                            <th className="text-center">Aksi</th>
                        </tr>
                    </thead>
                    <tbody>
                        {communityService.map(item => (
                            <tr key={item._id}>
                                <td>{item.title}</td>
                                <td>{item.executor}</td>
                                <td>{item.year}</td>
                                <td>{item.location}</td>
                                <td>{item.outcome}</td>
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

export default CommunityServiceListPage;