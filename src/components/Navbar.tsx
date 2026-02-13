import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion } from 'framer-motion';
import ThemeToggle from './ThemeToggle';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();

    const isActive = (path: string) => location.pathname === path;

    return (
        <>
            <nav className="fixed w-full z-50 top-0 left-0 border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md transition-colors duration-300">
                <div className="w-full px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-20">
                        {/* Left Side: Logo + Theme Toggle */}
                        <div className="flex items-center gap-6">
                            <Link to="/" className="flex items-center gap-2 group">
                                <div className="relative">
                                    <img src="/tg.jpeg" alt="TrustLock Logo" loading="lazy" className="h-8 w-8 object-contain rounded-full relative z-10" />
                                    <div className="absolute inset-0 bg-green-500/20 blur-lg rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                </div>
                                <span className="font-bold text-xl tracking-tight text-slate-900 dark:text-white group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors">
                                    Trust<span className="text-green-600 dark:text-green-500">Lock</span>
                                </span>
                            </Link>

                            {/* Theme Toggle Button - Now next to the name */}
                            <div className="hidden md:block">
                                <ThemeToggle />
                            </div>
                        </div>

                        {/* Right Side: Desktop Menu */}
                        <div className="hidden md:flex items-center gap-2">
                            {['/', '/analysis'].map((path) => (
                                <Link
                                    key={path}
                                    to={path}
                                    className={`relative px-4 py-2 rounded-full text-sm font-medium transition-colors ${isActive(path)
                                        ? 'text-green-700 dark:text-green-400'
                                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                                        }`}
                                >
                                    <span className="relative z-10">{path === '/' ? 'Home' : 'Analyse'}</span>
                                    {isActive(path) && (
                                        <motion.div
                                            layoutId="navbar-indicator"
                                            className="absolute inset-0 bg-green-100 dark:bg-green-500/10 rounded-full"
                                            transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                        />
                                    )}
                                </Link>
                            ))}

                            <div className="w-px h-6 bg-slate-200 dark:bg-slate-800 mx-2" />

                            <Link
                                to="/admin"
                                className="group relative px-6 py-2.5 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold text-sm overflow-hidden flex items-center gap-2 shadow-lg shadow-slate-900/20 hover:shadow-xl hover:scale-105 transition-all duration-300"
                            >
                                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                                <span className="relative z-10">Reports</span>
                            </Link>
                        </div>

                        {/* Mobile Button */}
                        <div className="md:hidden flex items-center gap-4">
                            <div className="md:hidden">
                                <ThemeToggle />
                            </div>

                            <button
                                onClick={() => setIsOpen(!isOpen)}
                                className="text-slate-900 dark:text-white p-2"
                            >
                                {isOpen ? <X /> : <Menu />}
                            </button>
                        </div>
                    </div>
                </div >

                {/* Mobile Menu */}
                {
                    isOpen && (
                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="md:hidden bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shadow-xl"
                        >
                            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                                <Link
                                    to="/"
                                    onClick={() => setIsOpen(false)}
                                    className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/5"
                                >
                                    Home
                                </Link>
                                <Link
                                    to="/analysis"
                                    onClick={() => setIsOpen(false)}
                                    className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/5"
                                >
                                    Analyse
                                </Link>
                                <Link
                                    to="/admin"
                                    onClick={() => setIsOpen(false)}
                                    className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/5"
                                >
                                    Reports
                                </Link>
                            </div>
                        </motion.div>
                    )
                }
            </nav >
        </>
    );
};

export default Navbar;
