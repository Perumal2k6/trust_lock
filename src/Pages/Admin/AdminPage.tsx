import React, { useEffect, useState } from 'react';
import { Users, AlertTriangle, ShieldCheck, Activity, Search } from 'lucide-react';

const AdminPage = () => {

    const [scans, setScans] = useState<any[]>([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [statsData, setStatsData] = useState({
        total: 0,
        threats: 0,
        real: 0,
        avgRisk: 0
    });
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(10);

    const filteredScans = scans.filter(scan =>
        scan.user.toLowerCase().includes(searchQuery.toLowerCase()) ||
        scan.status.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentScans = filteredScans.slice(indexOfFirstItem, indexOfLastItem);
    const totalPages = Math.ceil(filteredScans.length / itemsPerPage);

    const handlePageChange = (pageNumber: number) => {
        setCurrentPage(pageNumber);
    };

    useEffect(() => {
        const history = JSON.parse(localStorage.getItem('scanHistory') || '[]');

        // Robust deduplication based on content to handle rapid double-saves
        const uniqueHistory: any[] = [];
        const seen = new Set();

        history.forEach((scan: any) => {
            // Create a signature based on visible content
            const signature = `${scan.user}-${scan.time}-${scan.risk}-${scan.status}`;
            if (!seen.has(signature)) {
                seen.add(signature);
                uniqueHistory.push(scan);
            }
        });

        setScans(uniqueHistory);

        const total = uniqueHistory.length;
        const threats = uniqueHistory.filter((s: any) => s.status === 'MALICIOUS' || s.status === 'SUSPICIOUS').length;
        const real = uniqueHistory.filter((s: any) => s.status === 'AUTHENTIC').length;
        const avgRisk = total > 0 ? Math.round(uniqueHistory.reduce((acc: number, curr: any) => acc + (curr.risk || 0), 0) / total) : 0;

        setStatsData({ total, threats, real, avgRisk });
    }, []);

    const [graphData, setGraphData] = useState<number[][]>([[], [], [], []]);

    useEffect(() => {
        // Initialize with random data
        const initialData = Array(4).fill(0).map(() =>
            Array(20).fill(0).map(() => Math.floor(Math.random() * 40) + 30)
        );
        setGraphData(initialData);

        const interval = setInterval(() => {
            setGraphData(prevData => prevData.map(data => {
                const newData = [...data.slice(1)];
                const lastValue = data[data.length - 1] || 50;
                // Random organic movement
                const change = Math.floor(Math.random() * 20) - 10;
                let nextValue = lastValue + change;
                // Clamp values
                if (nextValue < 10) nextValue = 10;
                if (nextValue > 90) nextValue = 90;
                newData.push(nextValue);
                return newData;
            }));
        }, 600); // Update every 600ms for smooth motion

        return () => clearInterval(interval);
    }, []);

    const stats = [
        { label: 'Total Scans', value: statsData.total.toLocaleString(), icon: Activity, color: 'text-blue-500', border: 'border-blue-500/20', bg: 'bg-blue-500/10' },
        { label: 'Threats Detected', value: statsData.threats.toLocaleString(), icon: AlertTriangle, color: 'text-red-500', border: 'border-red-500/20', bg: 'bg-red-500/10' },
        { label: 'Verified Real', value: statsData.real.toLocaleString(), icon: ShieldCheck, color: 'text-green-500', border: 'border-green-500/20', bg: 'bg-green-500/10' },
        { label: 'Avg Risk Score', value: `${statsData.avgRisk}%`, icon: Users, color: 'text-purple-500', border: 'border-purple-500/20', bg: 'bg-purple-500/10' },
    ];

    return (
        <div className="pt-24 pb-12 w-full px-4 sm:px-6 lg:px-8">
            <div className="w-full mx-auto">
                <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Command Center</h1>
                        <p className="text-slate-600 dark:text-slate-400">System overview and threat intelligence monitoring.</p>
                    </div>
                </div>

                {/* KPI Cards with Graphs */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    {stats.map((stat, index) => {
                        const historyData = graphData[index] || [];

                        return (
                            <div key={index} className="bg-white dark:bg-slate-900/60 backdrop-blur-sm border border-slate-200 dark:border-white/5 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all group overflow-hidden relative">
                                <div className="absolute inset-0 bg-gradient-to-br from-transparent to-slate-50 dark:to-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />

                                <div className="relative z-10 flex justify-between items-start mb-6">
                                    <div>
                                        <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">{stat.label}</p>
                                        <h3 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">{stat.value}</h3>
                                    </div>
                                    <div className={`p-3 rounded-xl ${stat.bg} ${stat.border}`}>
                                        <stat.icon className={`w-5 h-5 ${stat.color}`} />
                                    </div>
                                </div>

                                {/* Graph Visualization */}
                                <div className="relative z-10 h-16 w-full">
                                    <svg className="w-full h-full overflow-visible" viewBox="0 0 100 40" preserveAspectRatio="none">
                                        <defs>
                                            <linearGradient id={`gradient-${index}`} x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="0%" stopColor="currentColor" stopOpacity="0.2" />
                                                <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
                                            </linearGradient>
                                        </defs>
                                        {(() => {
                                            const points = historyData.map((val, i) => {
                                                const x = (i / (historyData.length - 1)) * 100;
                                                const y = 40 - (val / 100) * 40; // Assume 0-100 scale
                                                return `${x},${y}`;
                                            }).join(' ');

                                            // Create area path (close loop)
                                            const areaPath = `
                                                M 0,40 
                                                ${historyData.map((val, i) => {
                                                const x = (i / (historyData.length - 1)) * 100;
                                                const y = 40 - (val / 100) * 40;
                                                return `L ${x},${y}`;
                                            }).join(' ')} 
                                                L 100,40 Z
                                            `;

                                            return (
                                                <g className={stat.color}>
                                                    <path d={areaPath} fill={`url(#gradient-${index})`} style={{ transition: 'd 0.6s linear' }} />
                                                    <polyline
                                                        fill="none"
                                                        stroke="currentColor"
                                                        strokeWidth="2"
                                                        points={points}
                                                        vectorEffect="non-scaling-stroke"
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        style={{ transition: 'points 0.6s linear' }}
                                                    />
                                                </g>
                                            );
                                        })()}
                                    </svg>
                                </div>
                            </div>
                        );
                    })}
                </div>

                <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                    {/* Main Table */}
                    <div className="xl:col-span-3 bg-white dark:bg-slate-900/60 backdrop-blur-sm border border-slate-200 dark:border-white/5 rounded-2xl overflow-hidden shadow-sm flex flex-col">
                        <div className="p-6 border-b border-slate-200 dark:border-white/5 flex justify-between items-center">
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Live Feed</h3>
                            <div className="flex items-center gap-4">
                                <select
                                    className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-1 text-sm focus:outline-none focus:border-blue-500"
                                    value={itemsPerPage}
                                    onChange={(e) => {
                                        setItemsPerPage(Number(e.target.value));
                                        setCurrentPage(1);
                                    }}
                                >
                                    <option value={10}>10</option>
                                    <option value={25}>25</option>
                                    <option value={50}>50</option>
                                </select>
                                <div className="relative">
                                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                    <input
                                        type="text"
                                        placeholder="Search logs..."
                                        className="bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg pl-9 pr-4 py-2 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-green-500"
                                        value={searchQuery}
                                        onChange={(e) => {
                                            setSearchQuery(e.target.value);
                                            setCurrentPage(1);
                                        }}
                                    />
                                </div>
                            </div>
                        </div>
                        <div className="overflow-x-auto flex-grow">
                            <table className="w-full text-left text-sm">
                                <thead className="bg-slate-50 dark:bg-slate-900/50 text-slate-600 dark:text-slate-300 uppercase tracking-wider text-xs font-bold border-b-2 border-slate-200 dark:border-slate-700">
                                    <tr>
                                        <th className="px-6 py-4">Target</th>
                                        <th className="px-6 py-4">Login ID</th>
                                        <th className="px-6 py-4">Classification</th>
                                        <th className="px-6 py-4">Risk Level</th>
                                        <th className="px-6 py-4">Timestamp</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y-2 divide-slate-100 dark:divide-slate-800/50">
                                    {currentScans.length === 0 ? (
                                        <tr>
                                            <td colSpan={5} className="px-6 py-10 text-center text-slate-500 font-medium">
                                                {scans.length === 0 ? "No recent scan data available." : "No matching records found."}
                                            </td>
                                        </tr>
                                    ) : (
                                        currentScans.map((scan) => (
                                            <tr key={scan.id} className="hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">
                                                <td className="px-6 py-4 font-bold text-slate-900 dark:text-white font-mono text-base">{scan.user}</td>
                                                <td className="px-6 py-4 text-slate-600 dark:text-slate-400 font-medium">
                                                    {scan.loginId || 'admin@trustguard.ai'}
                                                </td>
                                                <td className="px-6 py-4">
                                                    <span className={`inline-flex items-center px-3 py-1 rounded text-xs font-extrabold border ${scan.status === 'MALICIOUS' ? 'bg-red-100 dark:bg-red-500/10 text-red-700 dark:text-red-400 border-red-200 dark:border-red-500/20' :
                                                        scan.status === 'SUSPICIOUS' ? 'bg-yellow-100 dark:bg-yellow-500/10 text-yellow-700 dark:text-yellow-400 border-yellow-200 dark:border-yellow-500/20' :
                                                            'bg-green-100 dark:bg-green-500/10 text-green-700 dark:text-green-400 border-green-200 dark:border-green-500/20'
                                                        }`}>
                                                        {scan.status}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <div className="w-32 h-2.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                                                        <div
                                                            className={`h-full rounded-full ${scan.risk > 70 ? 'bg-red-500' : scan.risk > 30 ? 'bg-yellow-500' : 'bg-green-500'
                                                                }`}
                                                            style={{ width: `${scan.risk}%` }}
                                                        />
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 text-slate-600 dark:text-slate-400 font-semibold">{scan.time}</td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>

                        {/* Pagination Controls */}
                        {scans.length > itemsPerPage && (
                            <div className="p-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
                                <span className="text-sm text-slate-500">
                                    Showing {indexOfFirstItem + 1}-{Math.min(indexOfLastItem, scans.length)} of {scans.length}
                                </span>
                                <div className="flex gap-2">
                                    <button
                                        onClick={() => handlePageChange(currentPage - 1)}
                                        disabled={currentPage === 1}
                                        className="px-3 py-1 text-sm rounded-md border border-slate-200 dark:border-slate-700 disabled:opacity-50 hover:bg-slate-50 dark:hover:bg-slate-800"
                                    >
                                        Previous
                                    </button>
                                    <button
                                        onClick={() => handlePageChange(currentPage + 1)}
                                        disabled={currentPage === totalPages}
                                        className="px-3 py-1 text-sm rounded-md border border-slate-200 dark:border-slate-700 disabled:opacity-50 hover:bg-slate-50 dark:hover:bg-slate-800"
                                    >
                                        Next
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>

                </div>
            </div>
        </div>
    );
};

export default AdminPage;
