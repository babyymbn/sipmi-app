// client/src/pages/EducationListPage.js
import React, { useState, useEffect } from 'react';
import educationService from '../services/educationService';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const EducationListPage = () => {
    const [education, setEducation] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const { currentUser } = useAuth();

    useEffect(() => {
        fetchEducation();
    }, []);

    const fetchEducation = async () => {
        setLoading(true);
        try {
            const response = await educationService.getEducation();
            setEducation(response.data);
        } catch (err) {
            setError('Gagal memuat data pendidikan.');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Apakah Anda yakin ingin menghapus data pendidikan ini?')) {
            try {
                await educationService.deleteEducation(id);
                setEducation(education.filter(item => item._id !== id));
                alert('Data pendidikan berhasil dihapus.');
            } catch (err) {
                setError('Gagal menghapus data pendidikan.');
            }
        }
    };

    return (
        <div className="container mt-5">
            <h2 className="text-center mb-4 text-warning">Data Pendidikan</h2>
            {error && <div className="alert alert-danger">{error}</div>}

            <div className="d-flex justify-content-end mb-3">
                <Link to="/education/add" className="btn btn-warning">Tambah Data Baru</Link>
            </div>

            {loading ? (
                <div className="text-center text-muted">Memuat data...</div>
            ) : education.length === 0 ? (
                <div className="text-center text-muted">Tidak ada data pendidikan ditemukan.</div>
            ) : (
                <table className="table table-striped table-hover">
                    <thead className="bg-warning text-dark">
                        <tr>
                            <th>Kode MK</th>
                            <th>Nama MK</th>
                            <th>SKS</th>
                            <th>Prodi</th>
                            <th>Semester</th>
                            <th className="text-center">Aksi</th>
                        </tr>
                    </thead>
                    <tbody>
                        {education.map(item => (
                            <tr key={item._id}>
                                <td>{item.courseCode}</td>
                                <td>{item.courseName}</td>
                                <td>{item.sks}</td>
                                <td>{item.prodi}</td>
                                <td>{item.semester}</td>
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

export default EducationListPage;