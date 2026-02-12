import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, User, Users, Calendar, Hash, Image as ImageIcon, FileText, ChevronRight, ScanLine, ShieldAlert, Cpu, Activity, Instagram, Twitter, Facebook, Globe, MessageCircle } from 'lucide-react';
import NeuralBackground from '../../components/NeuralBackground';
import HumanoidBot from '../../components/HumanoidBot';

const RotatingLogo = ({ platform }: { platform: 'instagram' | 'x' | 'facebook' }) => {
    const colorClass = platform === 'instagram'
        ? 'from-pink-500 via-purple-500 to-orange-500'
        : platform === 'facebook'
            ? 'from-blue-600 via-blue-500 to-blue-700'
            : 'from-gray-700 via-black to-gray-900 dark:from-gray-200 dark:via-white dark:to-gray-400';

    const Icon = platform === 'instagram' ? Instagram : platform === 'facebook' ? Facebook : Twitter;

    return (
        <div className="relative w-32 h-32 mx-auto perspective-1000">
            <motion.div
                animate={{ rotateY: 360, rotateX: 15 }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                className="w-full h-full relative preserve-3d"
                style={{ transformStyle: 'preserve-3d' }}
            >
                {/* Front Face */}
                <div className={`absolute inset-0 rounded-[2rem] bg-gradient-to-br ${colorClass} flex items-center justify-center border border-white/20 shadow-[0_0_30px_rgba(0,0,0,0.3)] backface-hidden`}>
                    <Icon size={56} className="text-white drop-shadow-lg" />
                </div>
                {/* Back Face */}
                <div className={`absolute inset-0 rounded-[2rem] bg-gradient-to-bl ${colorClass} flex items-center justify-center border border-white/20 shadow-[0_0_30px_rgba(0,0,0,0.3)] backface-hidden`} style={{ transform: 'rotateY(180deg)' }}>
                    <Icon size={56} className="text-white drop-shadow-lg" style={{ transform: 'scaleX(-1)' }} />
                </div>
                {/* Side Glow Effect */}
                <div className={`absolute inset-0 rounded-[2rem] bg-gradient-to-r ${colorClass} blur-xl opacity-40 -z-10`} />
            </motion.div>

            {/* Floating Ring */}
            <motion.div
                animate={{ rotateX: 90, rotateZ: -360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                className={`absolute -inset-4 rounded-full border-2 border-dashed opacity-30 ${platform === 'instagram' ? 'border-pink-500' : platform === 'facebook' ? 'border-blue-500' : 'border-slate-500'}`}
                style={{ transform: 'rotateX(75deg)' }}
            />
        </div>
    );
};

const AnalysisPage = () => {
    const navigate = useNavigate();
    const [platform, setPlatform] = useState<'instagram' | 'x' | 'facebook'>('instagram');
    const [loading, setLoading] = useState(false);
    const [scanStep, setScanStep] = useState(0);
    const [formData, setFormData] = useState({
        username: '',
        followers: '',
        following: '',
        posts: '',
        hasProfilePhoto: 'no',
        hasBio: 'no'
    });

    const [activeField, setActiveField] = useState<string | null>(null);

    const getGuideMessage = (field: string | null) => {
        if (!field) return "System ready.";
        if (platform === 'facebook') {
            const fbMessages: Record<string, string> = {
                username: "Enter Page ID or URL.",
                followers: "Enter total likes/friends.",
                following: "Enter creation year (YYYY).",
                posts: "Enter posts in last 30 days.",
                hasProfilePhoto: "Select verification status.",
                hasBio: "Select about section detail."
            };
            return fbMessages[field] || "System ready.";
        }
        if (platform === 'x') {
            const xMessages: Record<string, string> = {
                username: "Enter X (Twitter) handle."
            };
            return xMessages[field] || "System ready.";
        }

        const defaultMessages: Record<string, string> = {
            username: "Enter target handle.",
            followers: "Enter followers count.",
            following: "Enter following count.",
            posts: "Enter total posts.",
            hasProfilePhoto: "Is image unique?",
            hasBio: "Is bio unique?",
            default: "System ready."
        };
        return defaultMessages[field] || defaultMessages.default;
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        const steps = ['Connecting to Database...', 'Analyzing Behavior Patterns...', 'Verifying Cross-References...', 'Finalizing Risk Score...'];
        for (let i = 0; i < steps.length; i++) {
            setScanStep(i);
            await new Promise(r => setTimeout(r, 800));
        }
        setLoading(false);
        navigate('/result', { state: { data: formData } });
    };

    return (
        <div id="analysis-container" className="min-h-screen bg-slate-50 dark:bg-slate-950 pt-24 pb-12 transition-colors duration-500 w-full overflow-x-hidden relative">
            <HumanoidBot activeField={activeField} guideMessage={getGuideMessage(activeField)} />
            <div className="w-full px-4 md:px-8 lg:px-12 relative z-10">
                <div className="flex justify-center mb-12">
                    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-1.5 rounded-2xl flex items-center shadow-lg relative w-full max-w-xl">
                        <motion.div
                            layout
                            transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                            className={`absolute inset-y-1.5 w-[calc(33.33%-4px)] rounded-xl bg-gradient-to-r shadow-md z-0 ${platform === 'instagram'
                                ? 'left-[33.33%] from-pink-500 to-purple-500'
                                : platform === 'facebook'
                                    ? 'left-1.5 from-blue-600 to-blue-700'
                                    : 'left-[calc(66.66%-2px)] from-slate-700 to-slate-900'
                                }`}
                        />
                        <button
                            onClick={() => setPlatform('facebook')}
                            className={`relative z-10 flex-1 flex items-center justify-center gap-2 py-3 rounded-xl transition-colors duration-300 ${platform === 'facebook' ? 'text-white font-bold' : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                                }`}
                        >
                            <Facebook size={20} />
                            <span className="text-sm">Facebook</span>
                        </button>
                        <button
                            onClick={() => setPlatform('instagram')}
                            className={`relative z-10 flex-1 flex items-center justify-center gap-2 py-3 rounded-xl transition-colors duration-300 ${platform === 'instagram' ? 'text-white font-bold' : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                                }`}
                        >
                            <Instagram size={20} />
                            <span className="text-sm">Instagram</span>
                        </button>
                        <button
                            onClick={() => setPlatform('x')}
                            className={`relative z-10 flex-1 flex items-center justify-center gap-2 py-3 rounded-xl transition-colors duration-300 ${platform === 'x' ? 'text-white font-bold' : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                                }`}
                        >
                            <Twitter size={20} />
                            <span className="text-sm">X / Twitter</span>
                        </button>
                    </div>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-12"
                >
                    <h1 className="text-3xl md:text-5xl font-bold mb-4 text-slate-900 dark:text-white tracking-tight">
                        {platform === 'instagram' ? 'Instagram ' : platform === 'facebook' ? 'Facebook ' : 'X Platform '}
                        <span className={`text-transparent bg-clip-text bg-gradient-to-r ${platform === 'instagram'
                            ? 'from-pink-500 to-purple-500'
                            : platform === 'facebook'
                                ? 'from-blue-600 to-blue-400'
                                : 'from-slate-600 to-slate-400 dark:from-white dark:to-slate-400'
                            }`}>
                            {platform === 'instagram' ? 'Profile Analysis' : platform === 'facebook' ? 'Page Audit' : 'Entity Scan'}
                        </span>
                    </h1>
                    <p className="text-slate-600 dark:text-slate-400 text-lg max-w-3xl mx-auto">
                        {platform === 'instagram'
                            ? "Initialize the heuristic scanning engine by providing the target's parameters."
                            : platform === 'facebook'
                                ? "Audit Facebook pages or profiles for authenticity and coordinated behavior."
                                : "Deploy advanced crawler bots to extract and analyze X (Twitter) entity footprint."}
                    </p>
                </motion.div>

                {loading ? (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="w-full max-w-4xl mx-auto bg-white dark:bg-slate-900/50 backdrop-blur-xl border border-slate-200 dark:border-green-500/30 p-16 rounded-3xl text-center shadow-2xl relative overflow-hidden"
                    >
                        {/* Background scanning effect */}
                        <div className="absolute inset-0 bg-green-500/5 animate-pulse pointer-events-none" />
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-green-500 to-transparent animate-scan" />

                        <div className="relative w-32 h-32 mx-auto mb-10">
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                                className="absolute inset-0 border-4 border-slate-200 dark:border-green-500/20 border-t-green-600 dark:border-t-green-500 rounded-full"
                            />
                            <motion.div
                                animate={{ rotate: -180 }}
                                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                                className="absolute inset-2 border-4 border-slate-200 dark:border-green-500/10 border-b-green-400 dark:border-b-green-400 rounded-full"
                            />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <ScanLine className="w-10 h-10 text-green-600 dark:text-green-500 animate-pulse" />
                            </div>
                        </div>

                        <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">System Processing</h3>
                        <div className="flex flex-col items-center gap-2">
                            <p className="text-green-600 dark:text-green-400 font-mono text-sm tracking-widest uppercase">
                                {['Connection Established', 'Heuristic Analysis', 'Cross-Referencing', 'Finalizing Report'][scanStep]}
                            </p>
                            <div className="w-64 h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full mt-4 overflow-hidden">
                                <motion.div
                                    className="h-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]"
                                    initial={{ width: "0%" }}
                                    animate={{ width: `${(scanStep + 1) * 25}%` }}
                                    transition={{ duration: 0.5 }}
                                />
                            </div>
                        </div>
                    </motion.div>
                ) : (
                    platform === 'instagram' ? (
                        <form onSubmit={handleSubmit} className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8">
                            {/* Column 1: Identity & Basics */}
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.1 }}
                                className="lg:col-span-4 flex flex-col h-full"
                            >
                                <div className="bg-white dark:bg-slate-900/60 backdrop-blur-xl border border-slate-200 dark:border-slate-800 p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 group relative overflow-hidden h-full">
                                    <NeuralBackground />
                                    <div className="relative z-10">
                                        <div className="flex items-center gap-4 mb-6">
                                            <div className="p-3 bg-blue-100 dark:bg-blue-500/10 rounded-xl text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform duration-300">
                                                <User className="w-6 h-6" />
                                            </div>
                                            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Target Profile</h3>
                                        </div>
                                        <div className="space-y-6">
                                            <div>
                                                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                                                    Handle / Username
                                                </label>
                                                <div className="relative">
                                                    <User className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                                                    <input
                                                        type="text"
                                                        name="username"
                                                        required
                                                        className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl pl-12 pr-4 py-3.5 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all font-medium"
                                                        placeholder="@username"
                                                        value={formData.username}
                                                        onChange={handleChange}
                                                        onFocus={() => setActiveField('username')}
                                                        onBlur={() => setActiveField(null)}
                                                    />
                                                </div>
                                            </div>

                                            <div className="pt-4 border-t border-slate-200 dark:border-slate-800/50">
                                                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                                                    Profile Photo
                                                </label>
                                                <div className="relative">
                                                    <ImageIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                                                    <select
                                                        name="hasProfilePhoto"
                                                        className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl pl-12 pr-4 py-3.5 text-slate-900 dark:text-white appearance-none cursor-pointer focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all font-medium"
                                                        value={formData.hasProfilePhoto}
                                                        onChange={handleChange}
                                                        onFocus={() => setActiveField('hasProfilePhoto')}
                                                        onBlur={() => setActiveField(null)}
                                                    >
                                                        <option value="no">No Image / Default</option>
                                                        <option value="yes">Verified Custom Image</option>
                                                    </select>
                                                </div>
                                            </div>

                                            <div>
                                                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                                                    Bio Analysis
                                                </label>
                                                <div className="relative">
                                                    <FileText className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                                                    <select
                                                        name="hasBio"
                                                        className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl pl-12 pr-4 py-3.5 text-slate-900 dark:text-white appearance-none cursor-pointer focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all font-medium"
                                                        value={formData.hasBio}
                                                        onChange={handleChange}
                                                        onFocus={() => setActiveField('hasBio')}
                                                        onBlur={() => setActiveField(null)}
                                                    >
                                                        <option value="no">Empty / Generic Pattern</option>
                                                        <option value="yes">Unique / Complex</option>
                                                    </select>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>

                            {/* Column 2: Metrics */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                                className="lg:col-span-4 flex flex-col h-full"
                            >
                                <div className="bg-white dark:bg-slate-900/60 backdrop-blur-xl border border-slate-200 dark:border-slate-800 p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 group h-full relative overflow-hidden">
                                    <NeuralBackground />
                                    <div className="relative z-10">
                                        <div className="flex items-center gap-4 mb-8">
                                            <div className="p-3 bg-green-100 dark:bg-green-500/10 rounded-xl text-green-600 dark:text-green-500 group-hover:scale-110 transition-transform duration-300">
                                                <Activity className="w-6 h-6" />
                                            </div>
                                            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Engagement Metrics</h3>
                                        </div>
                                        <div className="space-y-8">
                                            <div>
                                                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                                                    Follower Count
                                                </label>
                                                <div className="relative">
                                                    <Users className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                                                    <input
                                                        type="number"
                                                        name="followers"
                                                        required
                                                        className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl pl-12 pr-4 py-3.5 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all font-medium"
                                                        placeholder="0"
                                                        value={formData.followers}
                                                        onChange={handleChange}
                                                        onFocus={() => setActiveField('followers')}
                                                        onBlur={() => setActiveField(null)}
                                                    />
                                                </div>
                                            </div>
                                            <div>
                                                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                                                    Following Count
                                                </label>
                                                <div className="relative">
                                                    <Users className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                                                    <input
                                                        type="number"
                                                        name="following"
                                                        required
                                                        className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl pl-12 pr-4 py-3.5 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all font-medium"
                                                        placeholder="0"
                                                        value={formData.following}
                                                        onChange={handleChange}
                                                        onFocus={() => setActiveField('following')}
                                                        onBlur={() => setActiveField(null)}
                                                    />
                                                </div>
                                            </div>
                                            <div>
                                                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                                                    Total Posts
                                                </label>
                                                <div className="relative">
                                                    <Hash className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                                                    <input
                                                        type="number"
                                                        name="posts"
                                                        required
                                                        className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl pl-12 pr-4 py-3.5 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all font-medium"
                                                        placeholder="0"
                                                        value={formData.posts}
                                                        onChange={handleChange}
                                                        onFocus={() => setActiveField('posts')}
                                                        onBlur={() => setActiveField(null)}
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>

                            {/* Column 3: Action Panel */}
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.3 }}
                                className="lg:col-span-4 flex flex-col h-full"
                            >
                                <div className="bg-slate-900 dark:bg-slate-950 border border-slate-800 p-8 rounded-3xl shadow-2xl flex flex-col justify-between h-full relative overflow-hidden group">
                                    <NeuralBackground />
                                    <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-transparent opacity-50 z-0" />

                                    <NeuralBackground />
                                    <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-transparent opacity-50 z-0" />

                                    <div className="relative z-10 flex flex-col items-center text-center h-full justify-center">
                                        <div className="mb-6">
                                            <RotatingLogo platform="instagram" />
                                        </div>

                                        <h3 className="text-xl font-bold text-white mb-2">Ready to Scan</h3>
                                        <p className="text-slate-400 text-sm leading-relaxed mb-6 max-w-[240px]">
                                            Neural network initialized for deep profile analysis.
                                        </p>

                                        <div className="flex items-center gap-3 text-sm text-slate-300 bg-slate-800/50 px-4 py-2 rounded-full border border-slate-700/50">
                                            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                                            <span>System: <span className="text-green-400 font-mono">ONLINE</span></span>
                                        </div>
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className="w-full py-6 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 text-white font-bold text-lg rounded-2xl transition-all shadow-[0_0_20px_rgba(34,197,94,0.3)] hover:shadow-[0_0_30px_rgba(34,197,94,0.5)] active:scale-95 flex items-center justify-center gap-3 relative z-10 group-hover:tracking-wider duration-300"
                                    >
                                        <span>Start Analysis</span>
                                        <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                                    </button>
                                </div>
                            </motion.div>
                        </form>
                    ) : (
                        platform === 'facebook' ? (
                            <form onSubmit={handleSubmit} className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8">
                                {/* Column 1: Identity & Basics */}
                                <motion.div
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.1 }}
                                    className="lg:col-span-4 flex flex-col h-full"
                                >
                                    <div className="bg-white dark:bg-slate-900/60 backdrop-blur-xl border border-slate-200 dark:border-slate-800 p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 group relative overflow-hidden h-full">
                                        <NeuralBackground />
                                        <div className="relative z-10">
                                            <div className="flex items-center gap-4 mb-6">
                                                <div className="p-3 bg-blue-100 dark:bg-blue-600/10 rounded-xl text-blue-700 dark:text-blue-400 group-hover:scale-110 transition-transform duration-300">
                                                    <Facebook className="w-6 h-6" />
                                                </div>
                                                <h3 className="text-xl font-bold text-slate-900 dark:text-white">Facebook Identity</h3>
                                            </div>
                                            <div className="space-y-6">
                                                <div>
                                                    <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                                                        Page/Profile URL ID
                                                    </label>
                                                    <div className="relative">
                                                        <User className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                                                        <input
                                                            type="text"
                                                            name="username"
                                                            required
                                                            className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl pl-12 pr-4 py-3.5 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all font-medium"
                                                            placeholder="facebook.com/username"
                                                            value={formData.username}
                                                            onChange={handleChange}
                                                            onFocus={() => setActiveField('username')}
                                                            onBlur={() => setActiveField(null)}
                                                        />
                                                    </div>
                                                </div>

                                                <div className="pt-4 border-t border-slate-200 dark:border-slate-800/50">
                                                    <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                                                        Verification Status
                                                    </label>
                                                    <div className="relative">
                                                        <ShieldAlert className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                                                        <select
                                                            name="hasProfilePhoto"
                                                            className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl pl-12 pr-4 py-3.5 text-slate-900 dark:text-white appearance-none cursor-pointer focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all font-medium"
                                                            value={formData.hasProfilePhoto}
                                                            onChange={handleChange}
                                                            onFocus={() => setActiveField('hasProfilePhoto')}
                                                            onBlur={() => setActiveField(null)}
                                                        >
                                                            <option value="no">Unverified</option>
                                                            <option value="yes">Blue Badge Verified</option>
                                                        </select>
                                                    </div>
                                                </div>

                                                <div>
                                                    <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                                                        About Section Content
                                                    </label>
                                                    <div className="relative">
                                                        <FileText className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                                                        <select
                                                            name="hasBio"
                                                            className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl pl-12 pr-4 py-3.5 text-slate-900 dark:text-white appearance-none cursor-pointer focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all font-medium"
                                                            value={formData.hasBio}
                                                            onChange={handleChange}
                                                            onFocus={() => setActiveField('hasBio')}
                                                            onBlur={() => setActiveField(null)}
                                                        >
                                                            <option value="no">Minimal Info</option>
                                                            <option value="yes">Detailed Corp/Personal Info</option>
                                                        </select>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>

                                {/* Column 2: Metrics */}
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.2 }}
                                    className="lg:col-span-4 flex flex-col h-full"
                                >
                                    <div className="bg-white dark:bg-slate-900/60 backdrop-blur-xl border border-slate-200 dark:border-slate-800 p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 group h-full relative overflow-hidden">
                                        <NeuralBackground />
                                        <div className="relative z-10">
                                            <div className="flex items-center gap-4 mb-8">
                                                <div className="p-3 bg-blue-100 dark:bg-blue-600/10 rounded-xl text-blue-600 dark:text-blue-500 group-hover:scale-110 transition-transform duration-300">
                                                    <Activity className="w-6 h-6" />
                                                </div>
                                                <h3 className="text-xl font-bold text-slate-900 dark:text-white">Page Metrics</h3>
                                            </div>
                                            <div className="space-y-8">
                                                <div>
                                                    <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                                                        Total Likes / Friends
                                                    </label>
                                                    <div className="relative">
                                                        <Users className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                                                        <input
                                                            type="number"
                                                            name="followers"
                                                            required
                                                            className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl pl-12 pr-4 py-3.5 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all font-medium"
                                                            placeholder="0"
                                                            value={formData.followers}
                                                            onChange={handleChange}
                                                            onFocus={() => setActiveField('followers')}
                                                            onBlur={() => setActiveField(null)}
                                                        />
                                                    </div>
                                                </div>
                                                <div>
                                                    <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                                                        Page Creation Year
                                                    </label>
                                                    <div className="relative">
                                                        <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                                                        <input
                                                            type="number"
                                                            name="following"
                                                            required
                                                            className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl pl-12 pr-4 py-3.5 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all font-medium"
                                                            placeholder="YYYY"
                                                            value={formData.following}
                                                            onChange={handleChange}
                                                            onFocus={() => setActiveField('following')}
                                                            onBlur={() => setActiveField(null)}
                                                        />
                                                    </div>
                                                </div>
                                                <div>
                                                    <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                                                        Posts Last 30 Days
                                                    </label>
                                                    <div className="relative">
                                                        <Hash className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                                                        <input
                                                            type="number"
                                                            name="posts"
                                                            required
                                                            className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl pl-12 pr-4 py-3.5 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all font-medium"
                                                            placeholder="0"
                                                            value={formData.posts}
                                                            onChange={handleChange}
                                                            onFocus={() => setActiveField('posts')}
                                                            onBlur={() => setActiveField(null)}
                                                        />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>

                                {/* Column 3: Action Panel */}
                                <motion.div
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.3 }}
                                    className="lg:col-span-4 flex flex-col h-full"
                                >
                                    <div className="bg-slate-900 dark:bg-slate-950 border border-slate-800 p-8 rounded-3xl shadow-2xl flex flex-col justify-between h-full relative overflow-hidden group">
                                        <NeuralBackground />
                                        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 to-transparent opacity-50 z-0" />

                                        <div className="relative z-10 flex flex-col items-center text-center h-full justify-center">
                                            <div className="mb-6">
                                                <RotatingLogo platform="facebook" />
                                            </div>

                                            <h3 className="text-xl font-bold text-white mb-2">Audit Console</h3>
                                            <p className="text-slate-400 text-sm leading-relaxed mb-6 max-w-[240px]">
                                                Meta-graph analysis engine initialized for page verification.
                                            </p>

                                            <div className="flex items-center gap-3 text-sm text-slate-300 bg-slate-800/50 px-4 py-2 rounded-full border border-slate-700/50">
                                                <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                                                <span>Graph API: <span className="text-blue-400 font-mono">LINKED</span></span>
                                            </div>
                                        </div>

                                        <button
                                            type="submit"
                                            disabled={loading}
                                            className="w-full py-6 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white font-bold text-lg rounded-2xl transition-all shadow-[0_0_20px_rgba(37,99,235,0.3)] hover:shadow-[0_0_30px_rgba(37,99,235,0.5)] active:scale-95 flex items-center justify-center gap-3 relative z-10 group-hover:tracking-wider duration-300"
                                        >
                                            <span>Run Page Audit</span>
                                            <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                                        </button>
                                    </div>
                                </motion.div>
                            </form>
                        ) : (
                            <form onSubmit={handleSubmit} className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8">
                                {/* Column 1: Identity & Basics */}
                                <motion.div
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.1 }}
                                    className="lg:col-span-4 flex flex-col h-full"
                                >
                                    <div className="bg-white dark:bg-slate-900/60 backdrop-blur-xl border border-slate-200 dark:border-slate-800 p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 group relative overflow-hidden h-full">
                                        <NeuralBackground />
                                        <div className="relative z-10">
                                            <div className="flex items-center gap-4 mb-6">
                                                <div className="p-3 bg-slate-100 dark:bg-slate-700 rounded-xl text-slate-900 dark:text-white group-hover:scale-110 transition-transform duration-300">
                                                    <Twitter className="w-6 h-6" />
                                                </div>
                                                <h3 className="text-xl font-bold text-slate-900 dark:text-white">X Operations</h3>
                                            </div>
                                            <div className="space-y-6">
                                                <div>
                                                    <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                                                        Target Handle
                                                    </label>
                                                    <div className="relative">
                                                        <User className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                                                        <input
                                                            type="text"
                                                            name="username"
                                                            required
                                                            className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl pl-12 pr-4 py-3.5 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-slate-500 focus:ring-1 focus:ring-slate-500 transition-all font-medium font-mono"
                                                            placeholder="@handle"
                                                            value={formData.username}
                                                            onChange={handleChange}
                                                            onFocus={() => setActiveField('username')}
                                                            onBlur={() => setActiveField(null)}
                                                        />
                                                    </div>
                                                </div>

                                                <div className="pt-4 border-t border-slate-200 dark:border-slate-800/50">
                                                    <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                                                        Scan Depth
                                                    </label>
                                                    <div className="relative">
                                                        <ShieldAlert className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                                                        <select
                                                            name="hasBio"
                                                            className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl pl-12 pr-4 py-3.5 text-slate-900 dark:text-white appearance-none cursor-pointer focus:outline-none focus:border-slate-500 focus:ring-1 focus:ring-slate-500 transition-all font-medium"
                                                            value={formData.hasBio}
                                                            onChange={handleChange}
                                                        >
                                                            <option value="no">Standard Scan</option>
                                                            <option value="yes">Deep Forensics</option>
                                                        </select>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>

                                {/* Column 2: Metrics */}
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.2 }}
                                    className="lg:col-span-4 flex flex-col h-full"
                                >
                                    <div className="bg-white dark:bg-slate-900/60 backdrop-blur-xl border border-slate-200 dark:border-slate-800 p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 group h-full relative overflow-hidden">
                                        <NeuralBackground />
                                        <div className="relative z-10">
                                            <div className="flex items-center gap-4 mb-8">
                                                <div className="p-3 bg-slate-100 dark:bg-slate-800 rounded-xl text-slate-700 dark:text-slate-300 group-hover:scale-110 transition-transform duration-300">
                                                    <Globe className="w-6 h-6" />
                                                </div>
                                                <h3 className="text-xl font-bold text-slate-900 dark:text-white">Network Metrics</h3>
                                            </div>
                                            <div className="space-y-8">
                                                <div>
                                                    <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                                                        Follower Count
                                                    </label>
                                                    <div className="relative">
                                                        <Users className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                                                        <input
                                                            type="number"
                                                            name="followers"
                                                            required
                                                            className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl pl-12 pr-4 py-3.5 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-slate-500 focus:ring-1 focus:ring-slate-500 transition-all font-medium"
                                                            placeholder="0"
                                                            value={formData.followers}
                                                            onChange={handleChange}
                                                        />
                                                    </div>
                                                </div>
                                                <div>
                                                    <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                                                        Total Tweets
                                                    </label>
                                                    <div className="relative">
                                                        <MessageCircle className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                                                        <input
                                                            type="number"
                                                            name="posts"
                                                            required
                                                            className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl pl-12 pr-4 py-3.5 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-slate-500 focus:ring-1 focus:ring-slate-500 transition-all font-medium"
                                                            placeholder="0"
                                                            value={formData.posts}
                                                            onChange={handleChange}
                                                        />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>

                                {/* Column 3: Action Panel */}
                                <motion.div
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.3 }}
                                    className="lg:col-span-4 flex flex-col h-full"
                                >
                                    <div className="bg-slate-900 dark:bg-slate-950 border border-slate-800 p-8 rounded-3xl shadow-2xl flex flex-col justify-between h-full relative overflow-hidden group">
                                        <NeuralBackground />
                                        <div className="absolute inset-0 bg-gradient-to-br from-slate-700/10 to-transparent opacity-50 z-0" />

                                        <div className="relative z-10 flex flex-col items-center text-center h-full justify-center">
                                            <div className="mb-6">
                                                <RotatingLogo platform="x" />
                                            </div>

                                            <h3 className="text-xl font-bold text-white mb-2">X Protocol</h3>
                                            <p className="text-slate-400 text-sm leading-relaxed mb-6 max-w-[240px]">
                                                Bot swarm detection and sentiment analysis logic loaded.
                                            </p>

                                            <div className="flex items-center gap-3 text-sm text-slate-300 bg-slate-800/50 px-4 py-2 rounded-full border border-slate-700/50">
                                                <div className="w-2 h-2 rounded-full bg-slate-500 animate-pulse" />
                                                <span>API Access: <span className="text-slate-300 font-mono">GRANTED</span></span>
                                            </div>
                                        </div>

                                        <button
                                            type="submit"
                                            disabled={loading}
                                            className="w-full py-6 bg-gradient-to-r from-slate-700 to-slate-800 hover:from-slate-600 hover:to-slate-700 text-white font-bold text-lg rounded-2xl transition-all shadow-[0_0_20px_rgba(100,116,139,0.3)] hover:shadow-[0_0_30px_rgba(100,116,139,0.5)] active:scale-95 flex items-center justify-center gap-3 relative z-10 group-hover:tracking-wider duration-300"
                                        >
                                            <span>Initialize Intelligence Scan</span>
                                            <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                                        </button>
                                    </div>
                                </motion.div>
                            </form>
                        )
                    ))}
            </div>
        </div >
    );
};

export default AnalysisPage;
