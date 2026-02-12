import React from 'react';

const Footer = () => {
    return (
        <footer className="w-full bg-[#050505] border-t border-green-900/40 pt-16 pb-8 relative overflow-hidden">
            {/* Ambient background glow */}
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-green-500/50 to-transparent shadow-[0_0_15px_rgba(34,197,94,0.4)]" />

            <div className="w-full px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    <div className="col-span-1 md:col-span-2">
                        <div className="flex items-center gap-2 mb-4 group">
                            <div className="relative">
                                <img src="/tg.jpeg" alt="TrustLock Logo" className="h-6 w-6 object-contain rounded-full relative z-10 opacity-90" />
                                <div className="absolute inset-0 bg-green-500/30 blur-md rounded-full group-hover:bg-green-500/50 transition-colors" />
                            </div>
                            <span className="text-xl font-bold text-white tracking-tight drop-shadow-[0_0_10px_rgba(34,197,94,0.2)]">
                                Trust<span className="text-green-400 drop-shadow-[0_0_5px_rgba(74,222,128,0.5)]">Lock</span>
                            </span>
                        </div>
                        <p className="text-slate-400 max-w-sm leading-relaxed text-sm">
                            Advanced neural networks dedicated to preserving digital authenticity. We build the firewall between real humans and malicious automation.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-4 drop-shadow-[0_0_8px_rgba(255,255,255,0.1)]">Platform</h4>
                        <ul className="space-y-2 text-sm text-slate-400">
                            <li><a href="/analysis" className="hover:text-green-400 hover:drop-shadow-[0_0_8px_rgba(74,222,128,0.4)] transition-all duration-300">Start Analysis</a></li>

                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-4 drop-shadow-[0_0_8px_rgba(255,255,255,0.1)]">Legal & Trust</h4>
                        <ul className="space-y-2 text-sm text-slate-400">
                            <li><a href="/privacy" className="hover:text-green-400 hover:drop-shadow-[0_0_8px_rgba(74,222,128,0.4)] transition-all duration-300">Privacy Policy</a></li>
                            <li><a href="#" className="hover:text-green-400 hover:drop-shadow-[0_0_8px_rgba(74,222,128,0.4)] transition-all duration-300">Terms of Service</a></li>
                        </ul>
                    </div>
                </div>

                <div className="border-t-2 border-green-500/50 pt-8 flex flex-col items-center justify-center">
                    <p className="text-white text-sm text-center font-medium tracking-wide">
                        © {new Date().getFullYear()} Code Blaza Technology. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
