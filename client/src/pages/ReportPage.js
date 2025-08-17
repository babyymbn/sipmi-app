// client/src/pages/ReportPage.js
import React, { useState, useEffect } from 'react';
import { Bar } from 'react-chartjs-2';
import 'chart.js/auto';
import educationService from '../services/educationService';
import researchService from '../services/researchService';
import communityServiceService from '../services/communityServiceService';

const ReportPage = () => {
    const [reportData, setReportData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchAllData = async () => {
            setLoading(true);
            try {
                const education = await educationService.getEducation();
                const research = await researchService.getResearch();
                const communityService = await communityServiceService.getCommunityService();

                const data = {
                    education: education.data,
                    research: research.data,
                    communityService: communityService.data,
                };
                setReportData(data);
            } catch (err) {
                setError('Gagal memuat data laporan.');
                console.error('Error fetching report data:', err);
            } finally {
                setLoading(false);
            }
        };
        fetchAllData();
    }, []);

    const generateChartData = (data, type) => {
        const dataByYear = data.reduce((acc, curr) => {
            const year = curr.year;
            if (!acc[year]) acc[year] = 0;
            acc[year]++;
            return acc;
        }, {});

        const sortedYears = Object.keys(dataByYear).sort();
        const counts = sortedYears.map(year => dataByYear[year]);

        const backgroundColor = type === 'research' ? 'rgba(75, 192, 192, 0.6)' : 'rgba(153, 102, 255, 0.6)';
        const borderColor = type === 'research' ? 'rgba(75, 192, 192, 1)' : 'rgba(153, 102, 255, 1)';
        const label = type === 'research' ? 'Jumlah Penelitian per Tahun' : 'Jumlah Pengabdian per Tahun';

        return {
            labels: sortedYears,
            datasets: [
                {
                    label: label,
                    data: counts,
                    backgroundColor: backgroundColor,
                    borderColor: borderColor,
                    borderWidth: 1,
                },
            ],
        };
    };

    const chartOptions = {
        responsive: true,
        plugins: {
            legend: { position: 'top' },
        },
        scales: {
            y: { beginAtZero: true },
        },
    };

    const totalEducation = reportData ? reportData.education.length : 0;
    const totalResearch = reportData ? reportData.research.length : 0;
    const totalCommunityService = reportData ? reportData.communityService.length : 0;

    return (
        <div className="container mt-5">
            <h2 className="text-center mb-4 text-primary">Laporan & Capaian Tridharma</h2>
            {error && <div className="alert alert-danger">{error}</div>}

            {loading ? (
                <div className="text-center text-muted">Memuat laporan...</div>
            ) : (
                <div>
                    <div className="row text-center mb-5">
                        <div className="col-md-4">
                            <div className="card text-white bg-primary mb-3">
                                <div className="card-body">
                                    <h5 className="card-title">Total Penelitian</h5>
                                    <p className="card-text fs-2">{totalResearch}</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="card text-white bg-success mb-3">
                                <div className="card-body">
                                    <h5 className="card-title">Total Pengabdian</h5>
                                    <p className="card-text fs-2">{totalCommunityService}</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="card text-white bg-warning mb-3">
                                <div className="card-body">
                                    <h5 className="card-title">Total Pendidikan</h5>
                                    <p className="card-text fs-2">{totalEducation}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="row">
                        <div className="col-md-6">
                            <div className="card p-4">
                                <h4 className="text-center mb-4 text-secondary">Statistik Penelitian</h4>
                                {reportData && reportData.research.length > 0 ? (
                                    <Bar data={generateChartData(reportData.research, 'research')} options={{...chartOptions, plugins: { ...chartOptions.plugins, title: { display: true, text: 'Jumlah Penelitian Berdasarkan Tahun'}}}} />
                                ) : (
                                    <div className="text-center text-muted">Tidak ada data penelitian untuk membuat grafik.</div>
                                )}
                            </div>
                        </div>
                        <div className="col-md-6">
                            <div className="card p-4">
                                <h4 className="text-center mb-4 text-secondary">Statistik Pengabdian</h4>
                                {reportData && reportData.communityService.length > 0 ? (
                                    <Bar data={generateChartData(reportData.communityService, 'communityService')} options={{...chartOptions, plugins: { ...chartOptions.plugins, title: { display: true, text: 'Jumlah Pengabdian Berdasarkan Tahun'}}}} />
                                ) : (
                                    <div className="text-center text-muted">Tidak ada data pengabdian untuk membuat grafik.</div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ReportPage;