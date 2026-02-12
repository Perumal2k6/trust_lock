import React, { useEffect, useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { ShieldCheck, ShieldAlert, AlertTriangle, AlertOctagon, Share2, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const ResultPage = () => {
    const location = useLocation();
    const data = location.state?.data || {};
    const [result, setResult] = useState<any>(null);

    useEffect(() => {
        if (!data) return;
        const followers = parseInt(data.followers) || 0;
        const following = parseInt(data.following) || 0;
        const posts = parseInt(data.posts) || 0;
        const age = parseInt(data.accountAge) || 0;
        let score = 0;
        if (data.hasProfilePhoto === 'no') score += 30;
        if (data.hasBio === 'no') score += 20;
        if (age < 30) score += 20;
        if (following > followers * 5) score += 15;
        if (posts < 5 && age > 100) score += 10;
        const fakeProbability = Math.min(score, 99);
        let status = 'AUTHENTIC';
        let color = 'green';
        let BadgeIcon = ShieldCheck;
        let summary = "Low Risk Profile";
        if (fakeProbability > 70) {
            status = 'MALICIOUS';
            color = 'red';
            BadgeIcon = AlertOctagon;
            summary = "Critical Threat Level";
        } else if (fakeProbability > 30) {
            status = 'SUSPICIOUS';
            color = 'yellow';
            BadgeIcon = AlertTriangle;
            summary = "Potential Bot Activity";
        }

        const newResult = { probability: fakeProbability, status, color, BadgeIcon, summary };
        setResult(newResult);

        // Save to Local Storage for Admin Page
        const history = JSON.parse(localStorage.getItem('scanHistory') || '[]');
        const newRecord = {
            id: Date.now(),
            user: data.username || 'Unknown',
            status: status,
            risk: fakeProbability,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        // Avoid duplicates if needed, or just push
        localStorage.setItem('scanHistory', JSON.stringify([newRecord, ...history].slice(0, 50)));

    }, [data]);

    if (!result) return <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center text-green-600 dark:text-green-500">Decrypting Results...</div>;

    const getColorClass = (type: string) => {
        if (result.color === 'red') return type === 'bg' ? 'bg-red-500' : 'text-red-600 dark:text-red-500';
        if (result.color === 'yellow') return type === 'bg' ? 'bg-yellow-500' : 'text-yellow-600 dark:text-yellow-500';
        return type === 'bg' ? 'bg-green-500' : 'text-green-600 dark:text-green-500';
    };

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pt-24 pb-12 px-4 transition-colors duration-500 w-full">
            <div className="w-full px-4 md:px-8 lg:px-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">

                    {/* Main Score Card */}
                    <motion.div
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        className="bg-white dark:bg-slate-900/40 backdrop-blur-xl border border-slate-200 dark:border-slate-700 shadow-xl rounded-[2rem] p-12 relative overflow-hidden flex flex-col justify-center items-center min-h-[500px]"
                    >
                        <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 ${getColorClass('bg')} opacity-5 dark:opacity-10 blur-[100px] rounded-full`} />

                        <div className="relative z-10 text-center">
                            <h2 className="text-slate-500 dark:text-slate-400 text-sm font-bold uppercase tracking-[0.2em] mb-10">Trust Score Analysis</h2>

                            <div className="relative w-80 h-80 mx-auto mb-10 flex items-center justify-center">
                                <svg className="w-full h-full -rotate-90 transform">
                                    <circle cx="160" cy="160" r="140" stroke="currentColor" strokeWidth="4" className="text-slate-200 dark:text-slate-800" fill="none" />
                                    <circle
                                        cx="160" cy="160" r="140"
                                        stroke="currentColor" strokeWidth="12"
                                        className={getColorClass('text')}
                                        fill="none"
                                        strokeDasharray={2 * Math.PI * 140}
                                        strokeDashoffset={2 * Math.PI * 140 * (1 - result.probability / 100)}
                                        strokeLinecap="round"
                                    />
                                </svg>

                                <div className="absolute inset-0 flex flex-col items-center justify-center">
                                    <span className={`text-8xl font-black ${getColorClass('text')}`}>{result.probability}%</span>
                                    <span className="text-slate-500 text-sm font-bold uppercase mt-4">Fake Probability</span>
                                </div>
                            </div>

                            <div className={`inline-flex items-center gap-3 px-6 py-3 rounded-full border-2 ${result.color === 'red' ? 'bg-red-50 dark:bg-red-500/10 border-red-200 dark:border-red-500/30' :
                                result.color === 'yellow' ? 'bg-yellow-50 dark:bg-yellow-500/10 border-yellow-200 dark:border-yellow-500/30' :
                                    'bg-green-50 dark:bg-green-500/10 border-green-200 dark:border-green-500/30'
                                }`}>
                                <result.BadgeIcon className={`w-6 h-6 ${getColorClass('text')}`} />
                                <span className={`font-bold tracking-widest text-lg ${getColorClass('text')}`}>{result.status}</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Details Grid */}
                    <div className="space-y-6 flex flex-col justify-center">
                        <motion.div
                            initial={{ x: 20, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ delay: 0.1 }}
                            className="bg-white dark:bg-slate-900/40 backdrop-blur-xl border border-slate-200 dark:border-slate-700 shadow-xl rounded-[2rem] p-10 flex-grow"
                        >
                            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-8 flex items-center gap-3">
                                <span className={`w-3 h-10 rounded-full ${getColorClass('bg')}`} />
                                Detection Summary
                            </h3>

                            <p className="text-slate-600 dark:text-slate-300 text-xl leading-relaxed mb-10">
                                The account <span className="font-mono text-slate-900 dark:text-white bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded">@{data.username}</span> has been flagged as
                                <span className={`font-bold mx-2 ${getColorClass('text')}`}>{result.summary}</span>.
                                Our algorithms detected pattern irregularities consistent with {result.probability > 50 ? 'automated bot networks' : 'genuine organic behavior'}.
                            </p>

                            <div className="grid grid-cols-2 gap-6">
                                <div className="bg-slate-50 dark:bg-slate-900/50 p-6 rounded-2xl border border-slate-200 dark:border-white/5">
                                    <p className="text-sm text-slate-500 uppercase font-bold mb-2">Ratio Check</p>
                                    <p className="text-slate-900 dark:text-white font-mono text-2xl">{data.followers} / {data.following}</p>
                                </div>
                                <div className="bg-slate-50 dark:bg-slate-900/50 p-6 rounded-2xl border border-slate-200 dark:border-white/5">
                                    <p className="text-sm text-slate-500 uppercase font-bold mb-2">Account Age</p>
                                    <p className="text-slate-900 dark:text-white font-mono text-2xl">{data.accountAge} days</p>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ x: 20, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ delay: 0.2 }}
                            className="grid grid-cols-2 gap-6"
                        >
                            <Link to="/analysis" className="bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-900 dark:text-white py-3 px-6 rounded-xl flex items-center justify-center gap-2 transition-all hover:scale-[1.02] active:scale-95 font-semibold text-sm shadow-sm border border-slate-200 dark:border-slate-700">
                                <ArrowRight className="w-4 h-4" /> New Scan
                            </Link>
                            <button
                                onClick={() => {
                                    if (navigator.share) {
                                        navigator.share({
                                            title: 'TrustLock Analysis Report',
                                            text: `TrustLock Analysis Result: ${result.status} (${result.probability}% fake probability)`,
                                            url: window.location.href,
                                        })
                                            .catch((error) => console.log('Error sharing', error));
                                    } else {
                                        alert('Web Share API not supported in this browser.');
                                    }
                                }}
                                className="bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-900 dark:text-white py-3 px-6 rounded-xl flex items-center justify-center gap-2 transition-all hover:scale-[1.02] active:scale-95 font-semibold text-sm shadow-sm border border-slate-200 dark:border-slate-700"
                            >
                                <Share2 className="w-4 h-4" /> Share Report
                            </button>
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ResultPage;
