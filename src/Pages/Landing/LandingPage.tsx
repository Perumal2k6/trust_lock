import React, { Suspense } from 'react';
import { Link } from 'react-router-dom';
import { Scan, Activity, ArrowRight, Zap, CheckCircle2, Cpu, Lock } from 'lucide-react';
import { motion } from 'framer-motion';

// Lazy load Spline
const Spline = React.lazy(() => import('@splinetool/react-spline'));

const LandingPage = () => {
    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-500 w-full overflow-x-hidden">

            {/* Hero Section - Full Screen Layer Strategy */}
            <section className="relative pt-20 h-screen w-full flex items-center overflow-hidden">

                {/* Layer 1: Spline 3D Background - Covers entire screen */}
                <div className="absolute inset-0 z-0">
                    <Suspense fallback={<div className="w-full h-full flex items-center justify-center bg-slate-50 dark:bg-slate-950 text-slate-400"><Zap className="animate-bounce mr-2" /> Loading 3D Engine...</div>}>
                        <Spline className="w-full h-full" scene="https://prod.spline.design/x0o3B346q4JjM6TW/scene.splinecode" />
                    </Suspense>
                </div>

                {/* Layer 2: Content Overlay - Positioned on far left to avoid Robot */}
                {/* Layer 2: Content Overlay - Positioned on far left to avoid Robot */}
                <div className="container mx-auto px-4 sm:px-6 relative z-10 pointer-events-none h-full flex items-center justify-between">
                    {/* Left Side Content - Brighter & Glassy */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                        className="w-full max-w-[420px] pointer-events-auto bg-white/70 dark:bg-slate-900/80 backdrop-blur-2xl p-8 rounded-[2.5rem] border border-white/60 dark:border-white/10 shadow-2xl shadow-blue-500/10 ring-1 ring-white/40 dark:ring-white/5 relative overflow-hidden"
                    >
                        {/* Decorative Gradient Blob */}
                        <div className="absolute -top-20 -right-20 w-40 h-40 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />

                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-[11px] font-bold mb-4 border border-blue-100 dark:border-blue-500/20 uppercase tracking-wider relative z-10">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-500 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600 dark:bg-blue-500"></span>
                            </span>
                            System Online
                        </div>

                        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-4 leading-[1.1] drop-shadow-sm relative z-10">
                            Verify <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500 dark:from-blue-400 dark:to-cyan-300">Digital Trust.</span>
                        </h1>

                        <p className="text-base text-slate-600 dark:text-slate-300 mb-8 leading-relaxed font-medium relative z-10">
                            Advanced AI detection for synthetic profiles and deepfakes. Security that evolves with the threat.
                        </p>

                        <div className="flex flex-col gap-4 w-full relative z-10">
                            <Link
                                to="/analysis"
                                className="group relative w-full px-6 py-4 bg-gradient-to-r from-slate-900 to-slate-800 dark:from-blue-600 dark:to-cyan-600 text-white font-bold rounded-2xl transition-all hover:scale-[1.02] shadow-xl shadow-blue-500/20 flex items-center justify-center gap-3 overflow-hidden"
                            >
                                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                                <Scan className="w-5 h-5 relative z-10" />
                                <span className="relative z-10 text-lg">Start Analysis</span>
                            </Link>
                        </div>
                    </motion.div>

                    {/* Right Side - Vibrant Status Panel */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="hidden md:flex flex-col gap-5 w-full max-w-[340px] pointer-events-auto"
                    >
                        {/* Status Card 1 - Bright Blue */}
                        <div className="relative overflow-hidden bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl rounded-2xl p-5 border border-white/50 dark:border-white/10 shadow-lg hover:shadow-blue-500/20 transition-all duration-300 group hover:-translate-x-1">
                            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-cyan-500/5 group-hover:from-blue-500/10 group-hover:to-cyan-500/10 transition-colors" />
                            <div className="flex items-center justify-between relative z-10">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white shadow-lg shadow-blue-500/30 group-hover:scale-110 transition-transform duration-300">
                                        <Scan size={22} />
                                    </div>
                                    <div>
                                        <h4 className="text-base font-bold text-slate-900 dark:text-white">Secure Search</h4>
                                        <p className="text-xs font-semibold text-blue-600 dark:text-blue-400">Encrypted Channel</p>
                                    </div>
                                </div>
                                <div className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)] animate-pulse" />
                            </div>
                        </div>

                        {/* Status Card 2 - Bright Purple */}
                        <div className="relative overflow-hidden bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl rounded-2xl p-5 border border-white/50 dark:border-white/10 shadow-lg hover:shadow-purple-500/20 transition-all duration-300 group hover:-translate-x-1">
                            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-pink-500/5 group-hover:from-purple-500/10 group-hover:to-pink-500/10 transition-colors" />
                            <div className="flex items-center justify-between relative z-10">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white shadow-lg shadow-purple-500/30 group-hover:scale-110 transition-transform duration-300">
                                        <Cpu size={22} />
                                    </div>
                                    <div>
                                        <h4 className="text-base font-bold text-slate-900 dark:text-white">User Friendly Design</h4>
                                        <p className="text-xs font-semibold text-purple-600 dark:text-purple-400">Intuitive Interface</p>
                                    </div>
                                </div>
                                <div className="h-1.5 w-16 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                                    <div className="h-full bg-purple-500 w-2/3 animate-[shimmer_2s_infinite]" />
                                </div>
                            </div>
                        </div>

                        {/* Status Card 3 - Bright Emerald */}
                        <div className="relative overflow-hidden bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl rounded-2xl p-5 border border-white/50 dark:border-white/10 shadow-lg hover:shadow-emerald-500/20 transition-all duration-300 group hover:-translate-x-1">
                            <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/5 to-teal-500/5 group-hover:from-emerald-500/10 group-hover:to-teal-500/10 transition-colors" />
                            <div className="flex items-center justify-between relative z-10">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center text-white shadow-lg shadow-emerald-500/30 group-hover:scale-110 transition-transform duration-300">
                                        <Lock size={22} />
                                    </div>
                                    <div>
                                        <h4 className="text-base font-bold text-slate-900 dark:text-white">Authenticate</h4>
                                        <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">Verified Access</p>
                                    </div>
                                </div>
                                <div className="px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-500/20 text-[10px] font-bold text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-500/30">
                                    SECURE
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Features Stripe */}
            <section className="py-24 bg-white dark:bg-slate-900 transition-colors duration-500 w-full relative z-10">
                <div className="w-full px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-4xl mx-auto mb-16">
                        <h2 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6">Security without Compromise</h2>
                        <p className="text-lg text-slate-600 dark:text-slate-400">Advanced detection capabilities traditionally reserved for government agencies, now available for your platform.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
                        {[
                            {
                                title: "Profile Authenticity",
                                icon: Scan,
                                desc: "Evaluates account age, verification status, and public metadata to assess identity credibility.",
                                gradient: "from-blue-600 to-cyan-500",
                                accent: "text-blue-500"
                            },
                            {
                                title: "Behavioral Analysis",
                                icon: Activity,
                                desc: "Analyzes tweet frequency, engagement patterns, and activity consistency to detect automated behavior.",
                                gradient: "from-emerald-500 to-green-600",
                                accent: "text-emerald-500"
                            },
                            {
                                title: "Network Forensics",
                                icon: Cpu,
                                desc: "Examines follower-following ratios and growth patterns to identify suspicious coordinated networks.",
                                gradient: "from-violet-600 to-purple-500",
                                accent: "text-violet-500"
                            }
                        ].map((item, index) => (
                            <div key={index} className="group relative p-0.5 rounded-3xl overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-cyan-500/10">
                                {/* Animated Border Gradient */}
                                <div className={`absolute inset-0 bg-gradient-to-br from-slate-200/50 to-slate-200/0 dark:from-white/10 dark:to-white/0 group-hover:from-cyan-500 group-hover:to-blue-600 transition-all duration-500 opacity-100`} />

                                <div className="relative h-full bg-slate-50 dark:bg-slate-900/90 backdrop-blur-3xl rounded-[22px] p-8 overflow-hidden">
                                    {/* Background Grid Pattern */}
                                    <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#000_1px,transparent_1px)] dark:bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />

                                    {/* Icon */}
                                    <div className={`w-14 h-14 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-sm ${item.accent}`}>
                                        <item.icon size={28} className="drop-shadow-sm" />
                                    </div>

                                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 group-hover:translate-x-1 transition-transform">
                                        {item.title}
                                    </h3>

                                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm font-medium">
                                        {item.desc}
                                    </p>

                                    {/* Bottom Highlight */}
                                    <div className={`absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r ${item.gradient} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500`} />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section >
        </div >
    );
};

export default LandingPage;
