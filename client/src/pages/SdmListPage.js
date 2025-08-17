// client/src/pages/SdmListPage.js
import React, { useState, useEffect } from 'react';
import sdmService from '../services/sdmService';
import { Link } from 'react-router-dom';

const SdmListPage = () => {
    const [sdm, setSdm] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchSdm();
    }, []);

    const fetchSdm = async () => {
        setLoading(true);
        try {
            const response = await sdmService.getSdm();
            setSdm(response.data);
        } catch (err) {
            setError('Gagal memuat data SDM.');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Apakah Anda yakin ingin menghapus data SDM ini?')) {
            try {
                await sdmService.deleteSdm(id);
                setSdm(sdm.filter(item => item._id !== id));
                alert('Data SDM berhasil dihapus.');
            } catch (err) {
                setError('Gagal menghapus data SDM.');
            }
        }
    };

    return (
        <div className="container mt-5">
            <h2 className="text-center mb-4 text-success">Data Sumber Daya Manusia</h2>
            {error && <div className="alert alert-danger">{error}</div>}

            <div className="d-flex justify-content-end mb-3">
                <Link to="/sdm/add" className="btn btn-success">Tambah Data SDM</Link>
            </div>

            {loading ? (
                <div className="text-center text-muted">Memuat data...</div>
            ) : sdm.length === 0 ? (
                <div className="text-center text-muted">Tidak ada data SDM ditemukan.</div>
            ) : (
                <table className="table table-striped table-hover">
                    <thead className="bg-success text-white">
                        <tr>
                            <th>NIP/NIDN</th>
                            <th>Nama</th>
                            <th>Jabatan</th>
                            <th>Unit Kerja</th>
                            <th>Jenis</th>
                            <th className="text-center">Aksi</th>
                        </tr>
                    </thead>
                    <tbody>
                        {sdm.map(item => (
                            <tr key={item._id}>
                                <td>{item.nip}</td>
                                <td>{item.name}</td>
                                <td>{item.jabatan}</td>
                                <td>{item.unit}</td>
                                <td>{item.jenis}</td>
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

export default SdmListPage;