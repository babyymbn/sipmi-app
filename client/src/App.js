// client/src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import PrivateRoute from './components/PrivateRoute';

// Mengimpor halaman-halaman
import LoginPage from './pages/LoginPage';
import DocumentListPage from './pages/DocumentListPage';
import DocumentUploadPage from './pages/DocumentUploadPage';
import UserListPage from './pages/UserListPage';
import UserFormPage from './pages/UserFormPage';
import StudentListPage from './pages/StudentListPage';
import StudentFormPage from './pages/StudentFormPage';
import SdmListPage from './pages/SdmListPage';
import SdmFormPage from './pages/SdmFormPage';
import FinanceListPage from './pages/FinanceListPage';
import FinanceFormPage from './pages/FinanceFormPage';
import EducationListPage from './pages/EducationListPage';
import EducationFormPage from './pages/EducationFormPage';
import ResearchListPage from './pages/ResearchListPage';
import ResearchFormPage from './pages/ResearchFormPage';
import CommunityServiceListPage from './pages/CommunityServiceListPage';
import CommunityServiceFormPage from './pages/CommunityServiceFormPage';
import ReportPage from './pages/ReportPage';
import Footer from './components/Footer';

// Komponen dummy DashboardPage
const DashboardPage = () => {
    const { currentUser, logout } = useAuth();
    return (
        <div style={{ 
            padding: '40px', 
            textAlign: 'center', 
            backgroundColor: '#e3f2fd', // Latar belakang biru muda
            minHeight: '100vh', 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center',
            fontFamily: 'Roboto, sans-serif'
        }}>
            <h2 style={{ 
                color: '#007bff', 
                marginBottom: '10px', 
                fontWeight: 'bold',
                fontSize: '2.5rem'
            }}>SELAMAT DATANG DI SISTEM INFORMASI DALAM PENGUATAN SISTEM PENJAMIN MUTU INTERNAL!</h2>
            {currentUser && (
                <p style={{ 
                    fontSize: '1.2rem', 
                    color: '#495057', 
                    marginBottom: '40px' 
                }}>Anda login sebagai: <strong style={{ color: '#28a745' }}>{currentUser.username}</strong> (<span style={{ textTransform: 'capitalize' }}>{currentUser.role}</span>)</p>
            )}
            <div style={{ 
                display: 'flex', 
                flexWrap: 'wrap', 
                justifyContent: 'center', 
                gap: '15px' 
            }}>
                <a href="/documents" className="btn btn-info" style={{ minWidth: '200px' }}>Manajemen Dokumen</a>
                <a href="/students" className="btn btn-warning" style={{ minWidth: '200px' }}>Data Mahasiswa</a>
                <a href="/sdm" className="btn btn-success" style={{ minWidth: '200px' }}>Data SDM</a>
                <a href="/finance" className="btn btn-info" style={{ minWidth: '200px' }}>Keuangan, Sarana & Prasarana</a>
                <a href="/education" className="btn btn-warning" style={{ minWidth: '200px' }}>Data Pendidikan</a>
                <a href="/research" className="btn btn-success" style={{ minWidth: '200px' }}>Data Penelitian</a>
                <a href="/community-service" className="btn btn-info" style={{ minWidth: '200px' }}>Pengabdian Masyarakat</a>
                <a href="/users" className="btn btn-secondary" style={{ minWidth: '200px' }}>Manajemen Pengguna</a>
                <a href="/reports" className="btn btn-primary" style={{ minWidth: '200px' }}>Laporan Tridharma</a>
                <button onClick={logout} className="btn btn-danger" style={{ minWidth: '200px' }}>Logout</button>
            </div>
        </div>
    );
};

// Komponen NotFoundPage (untuk 404)
const NotFoundPage = () => {
    return (
        <div style={{ padding: '20px', textAlign: 'center', backgroundColor: '#ffe0e0', minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <h1 style={{ color: '#dc3545', fontSize: '3em' }}>404 - Halaman Tidak Ditemukan</h1>
            <p style={{ fontSize: '1.2em', color: '#6c757d' }}>Maaf, halaman yang Anda cari tidak ada.</p>
            <a href="/" style={{ color: '#007bff', textDecoration: 'none', fontSize: '1.1em', marginTop: '20px' }}>Kembali ke Beranda</a>
        </div>
    );
};

// Komponen UnauthorizedPage (untuk 403)
const UnauthorizedPage = () => {
    return (
        <div style={{ padding: '20px', textAlign: 'center', backgroundColor: '#fff3cd', minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <h1 style={{ color: '#ffc107', fontSize: '3em' }}>403 - Akses Ditolak</h1>
            <p style={{ fontSize: '1.2em', color: '#6c757d' }}>Anda tidak memiliki izin untuk mengakses halaman ini.</p>
            <a href="/" style={{ color: '#007bff', textDecoration: 'none', fontSize: '1.1em', marginTop: '20px' }}>Kembali ke Beranda</a>
        </div>
    );
};

function App() {
    return (
        <Router>
            <AuthProvider>
                <main>
                    <Routes>
                        <Route path="/login" element={<LoginPage />} />
                        <Route path="/unauthorized" element={<UnauthorizedPage />} />

                        <Route element={<PrivateRoute allowedRoles={['admin', 'auditor', 'staff']} />}>
                            <Route path="/dashboard" element={<DashboardPage />} />
                            <Route path="/documents" element={<DocumentListPage />} />
                            <Route element={<PrivateRoute allowedRoles={['admin', 'staff']} />}>
                                <Route path="/documents/upload" element={<DocumentUploadPage />} />
                            </Route>
                            <Route element={<PrivateRoute allowedRoles={['admin']} />}>
                                <Route path="/users" element={<UserListPage />} />
                                <Route path="/users/add" element={<UserFormPage />} />
                            </Route>
                            <Route element={<PrivateRoute allowedRoles={['admin', 'staff']} />}>
                                <Route path="/students" element={<StudentListPage />} />
                                <Route path="/students/add" element={<StudentFormPage />} />
                            </Route>
                            <Route element={<PrivateRoute allowedRoles={['admin', 'staff']} />}>
                                <Route path="/sdm" element={<SdmListPage />} />
                                <Route path="/sdm/add" element={<SdmFormPage />} />
                            </Route>
                            <Route element={<PrivateRoute allowedRoles={['admin', 'staff']} />}>
                                <Route path="/finance" element={<FinanceListPage />} />
                                <Route path="/finance/add" element={<FinanceFormPage />} />
                            </Route>
                            <Route element={<PrivateRoute allowedRoles={['admin', 'staff']} />}>
                                <Route path="/education" element={<EducationListPage />} />
                                <Route path="/education/add" element={<EducationFormPage />} />
                            </Route>
                            <Route element={<PrivateRoute allowedRoles={['admin', 'staff']} />}>
                                <Route path="/research" element={<ResearchListPage />} />
                                <Route path="/research/add" element={<ResearchFormPage />} />
                            </Route>
                            <Route element={<PrivateRoute allowedRoles={['admin', 'staff']} />}>
                                <Route path="/community-service" element={<CommunityServiceListPage />} />
                                <Route path="/community-service/add" element={<CommunityServiceFormPage />} />
                            </Route>
                            <Route path="/reports" element={<ReportPage />} />
                        </Route>

                        <Route path="/" element={<PrivateRoute allowedRoles={['admin', 'auditor', 'staff']} />}>
                            <Route index element={<DashboardPage />} />
                        </Route>

                        <Route path="*" element={<NotFoundPage />} />
                    </Routes>
                </main>
                <Footer /> 
            </AuthProvider>
        </Router>
    );
}

export default App;