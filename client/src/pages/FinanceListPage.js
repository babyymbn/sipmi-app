// client/src/pages/FinanceListPage.js
import React, { useState, useEffect } from 'react';
import financeService from '../services/financeService';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const FinanceListPage = () => {
    const [finance, setFinance] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const { currentUser } = useAuth();

    useEffect(() => {
        fetchFinance();
    }, []);

    const fetchFinance = async () => {
        setLoading(true);
        try {
            const response = await financeService.getFinance();
            setFinance(response.data);
        } catch (err) {
            setError('Gagal memuat data keuangan.');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Apakah Anda yakin ingin menghapus data keuangan ini?')) {
            try {
                await financeService.deleteFinance(id);
                setFinance(finance.filter(item => item._id !== id));
                alert('Data keuangan berhasil dihapus.');
            } catch (err) {
                setError('Gagal menghapus data keuangan.');
            }
        }
    };

    return (
        <div className="container mt-5">
            <h2 className="text-center mb-4 text-info">Data Keuangan, Sarana & Prasarana</h2>
            {error && <div className="alert alert-danger">{error}</div>}

            <div className="d-flex justify-content-end mb-3">
                <Link to="/finance/add" className="btn btn-info">Tambah Data Baru</Link>
            </div>

            {loading ? (
                <div className="text-center text-muted">Memuat data...</div>
            ) : finance.length === 0 ? (
                <div className="text-center text-muted">Tidak ada data keuangan ditemukan.</div>
            ) : (
                <table className="table table-striped table-hover">
                    <thead className="bg-info text-white">
                        <tr>
                            <th>Item</th>
                            <th>Deskripsi</th>
                            <th>Kategori</th>
                            <th>Nilai (Rp)</th>
                            <th>Tahun</th>
                            <th className="text-center">Aksi</th>
                        </tr>
                    </thead>
                    <tbody>
                        {finance.map(item => (
                            <tr key={item._id}>
                                <td>{item.item}</td>
                                <td>{item.description}</td>
                                <td>{item.category}</td>
                                <td>
                                  {new Intl.NumberFormat('id-ID', {
                                      style: 'currency',
                                      currency: 'IDR',
                                      minimumFractionDigits: 0,
                                  }).format(item.value)}
                                </td>
                                <td>{item.year}</td>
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

export default FinanceListPage;