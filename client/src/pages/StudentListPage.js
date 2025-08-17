// client/src/pages/StudentListPage.js
import React, { useState, useEffect } from 'react';
import studentService from '../services/studentService';
import { Link } from 'react-router-dom';

const StudentListPage = () => {
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchStudents();
    }, []);

    const fetchStudents = async () => {
        setLoading(true);
        try {
            const response = await studentService.getStudents();
            setStudents(response.data);
        } catch (err) {
            setError('Gagal memuat data mahasiswa.');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Apakah Anda yakin ingin menghapus data mahasiswa ini?')) {
            try {
                await studentService.deleteStudent(id);
                setStudents(students.filter(student => student._id !== id));
                alert('Data mahasiswa berhasil dihapus.');
            } catch (err) {
                setError('Gagal menghapus data mahasiswa.');
            }
        }
    };

    return (
        <div className="container mt-5">
            <h2 className="text-center mb-4 text-warning">Data Mahasiswa</h2>
            {error && <div className="alert alert-danger">{error}</div>}

            <div className="d-flex justify-content-end mb-3">
                <Link to="/students/add" className="btn btn-warning">Tambah Mahasiswa Baru</Link>
            </div>

            {loading ? (
                <div className="text-center text-muted">Memuat data...</div>
            ) : students.length === 0 ? (
                <div className="text-center text-muted">Tidak ada data mahasiswa ditemukan.</div>
            ) : (
                <table className="table table-striped table-hover">
                    <thead className="bg-warning text-dark">
                        <tr>
                            <th>NIM</th>
                            <th>Nama</th>
                            <th>Prodi</th>
                            <th>Tahun Masuk</th>
                            <th className="text-center">Aksi</th>
                        </tr>
                    </thead>
                    <tbody>
                        {students.map(student => (
                            <tr key={student._id}>
                                <td>{student.nim}</td>
                                <td>{student.nama}</td>
                                <td>{student.prodi}</td>
                                <td>{student.tahunMasuk}</td>
                                <td className="text-center">
                                    <button onClick={() => handleDelete(student._id)} className="btn btn-danger btn-sm">Hapus</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
};

export default StudentListPage;