import { motion } from 'framer-motion';
import { Shield, Lock, Database, UserCheck } from 'lucide-react';

const PrivacyPage = () => {
    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-500 pt-24 pb-12 px-4 sm:px-6 lg:px-8">
            <div className="w-full">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6">Privacy Policy</h1>
                    <p className="text-lg text-slate-600 dark:text-slate-400 mb-12 leading-relaxed">
                        At TrustLock, we believe privacy is a fundamental human right, especially in the age of AI. Our architecture is designed to verify authenticity without compromising individual anonymity.
                    </p>

                    <div className="space-y-12">
                        {/* Section 1 */}
                        <section>
                            <div className="flex items-center gap-3 mb-4">
                                <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg text-green-600 dark:text-green-400">
                                    <Shield className="w-6 h-6" />
                                </div>
                                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Data Minimization</h2>
                            </div>
                            <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                                We operate on a principle of least privilege. TrustLock only processes the metadata necessary to verify digital authenticity. We do not store the content of messages, personal photos, or biometric data once the verification process is complete.
                            </p>
                            <ul className="list-disc pl-5 text-slate-600 dark:text-slate-400 space-y-2">
                                <li>Ephemeral processing of media files.</li>
                                <li>No long-term storage of user content.</li>
                                <li>Cryptographic hashing of identifiers.</li>
                            </ul>
                        </section>

                        {/* Section 2 */}
                        <section>
                            <div className="flex items-center gap-3 mb-4">
                                <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg text-blue-600 dark:text-blue-400">
                                    <Database className="w-6 h-6" />
                                </div>
                                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Information We Collect</h2>
                            </div>
                            <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                                To provide our verification services, we may collect:
                            </p>
                            <ul className="list-disc pl-5 text-slate-600 dark:text-slate-400 space-y-2">
                                <li><strong>Usage Data:</strong> API interaction logs, timestamp of requests, and response status.</li>
                                <li><strong>Device Telemetry:</strong> Browser type, OS version, and network fingerprints to detect bot farms.</li>
                                <li><strong>Account Info:</strong> Email and organizational details for enterprise clients.</li>
                            </ul>
                        </section>

                        {/* Section 3 */}
                        <section>
                            <div className="flex items-center gap-3 mb-4">
                                <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg text-purple-600 dark:text-purple-400">
                                    <Lock className="w-6 h-6" />
                                </div>
                                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">How We Secure Your Data</h2>
                            </div>
                            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                                All data in transit is encrypted via TLS 1.3. At rest, sensitive metadata is encrypted using AES-256. Our verification nodes operate in isolated environments to prevent cross-contamination or unauthorized access.
                            </p>
                        </section>

                        {/* Section 4 */}
                        <section>
                            <div className="flex items-center gap-3 mb-4">
                                <div className="p-2 bg-orange-100 dark:bg-orange-900/30 rounded-lg text-orange-600 dark:text-orange-400">
                                    <UserCheck className="w-6 h-6" />
                                </div>
                                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Your Rights</h2>
                            </div>
                            <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                                Depending on your jurisdiction, you have the right to:
                            </p>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="p-4 bg-white dark:bg-slate-900/50 rounded-xl border border-slate-200 dark:border-slate-800">
                                    <h3 className="font-bold text-slate-900 dark:text-white mb-2">Access & Portability</h3>
                                    <p className="text-sm text-slate-600 dark:text-slate-400">Request a copy of your data in a machine-readable format.</p>
                                </div>
                                <div className="p-4 bg-white dark:bg-slate-900/50 rounded-xl border border-slate-200 dark:border-slate-800">
                                    <h3 className="font-bold text-slate-900 dark:text-white mb-2">Right to Erasure</h3>
                                    <p className="text-sm text-slate-600 dark:text-slate-400">Request permanent deletion of your account and associated metadata.</p>
                                </div>
                            </div>
                        </section>

                        <div className="mt-12 pt-8 border-t border-slate-200 dark:border-slate-800 text-sm text-slate-500 dark:text-slate-500">
                            Last Updated: {new Date().toLocaleDateString()}
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default PrivacyPage;
