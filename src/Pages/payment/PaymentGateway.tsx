
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Lock, CheckCircle, CreditCard, Smartphone, ShieldCheck, ChevronRight, Check } from 'lucide-react';
import NeuralBackground from '../../components/NeuralBackground';

const PaymentGateway = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [termsAccepted, setTermsAccepted] = useState(false);
    const [selectedPayment, setSelectedPayment] = useState<string | null>(null);

    const handlePaymentSelect = (method: string) => {
        setSelectedPayment(method);
    };

    const handleRegister = (e: React.FormEvent) => {
        e.preventDefault();
        if (!termsAccepted) {
            alert("Please accept the terms and conditions.");
            return;
        }
        if (!selectedPayment) {
            alert("Please select a payment method.");
            return;
        }
        console.log("Registering with:", { email, password, paymentMethod: selectedPayment });
        alert("Registration Successful! Proceeding to payment...");
    };

    return (
        <div className="min-h-screen pt-24 pb-12 w-full flex items-center justify-center px-4 relative overflow-hidden bg-slate-50 dark:bg-slate-950">
            {/* Background Effects */}
            <div className="absolute inset-0 z-0">
                <NeuralBackground />
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="w-full max-w-md relative z-10"
            >
                <div className="bg-white dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200 dark:border-slate-800 p-8 rounded-3xl shadow-2xl relative overflow-hidden">

                    {/* Header */}
                    <div className="text-center mb-8">
                        <div className="w-16 h-16 bg-blue-100 dark:bg-blue-500/10 rounded-2xl flex items-center justify-center mx-auto mb-4 text-blue-600 dark:text-blue-400">
                            <ShieldCheck size={32} />
                        </div>
                        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Secure Registration</h2>
                        <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Create your account to access premium features.</p>
                    </div>

                    <form onSubmit={handleRegister} className="space-y-6">
                        {/* Account Details */}
                        <div className="space-y-4">
                            <div className="relative group">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
                                <input
                                    type="email"
                                    placeholder="Email Address"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full bg-slate-50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800 rounded-xl pl-12 pr-4 py-3.5 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                                    required
                                />
                            </div>
                            <div className="relative group">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
                                <input
                                    type="password"
                                    placeholder="Password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full bg-slate-50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800 rounded-xl pl-12 pr-4 py-3.5 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                                    required
                                />
                            </div>
                        </div>

                        {/* Terms & Conditions */}
                        <div className="flex items-start gap-3 p-4 bg-slate-50 dark:bg-slate-800/30 rounded-xl border border-slate-100 dark:border-slate-800">
                            <div className="relative flex items-center">
                                <input
                                    type="checkbox"
                                    id="terms"
                                    checked={termsAccepted}
                                    onChange={(e) => setTermsAccepted(e.target.checked)}
                                    className="peer h-5 w-5 cursor-pointer appearance-none rounded-md border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 checked:bg-blue-500 checked:border-blue-500 transition-all"
                                />
                                <Check className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white opacity-0 peer-checked:opacity-100 transition-opacity" />
                            </div>
                            <label htmlFor="terms" className="text-sm text-slate-600 dark:text-slate-400 leading-tight cursor-pointer select-none">
                                I confirm that I agree to the <a href="/terms" className="text-blue-600 dark:text-blue-400 font-semibold hover:underline">Terms of Service</a> and <a href="/privacy" className="text-blue-600 dark:text-blue-400 font-semibold hover:underline">Privacy Policy</a>.
                            </label>
                        </div>

                        {/* Payment Options */}
                        <div className="space-y-3">
                            <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Select Payment Method</label>
                            <div className="grid grid-cols-2 gap-3">
                                {[
                                    { id: 'phonepe', name: 'PhonePe', color: 'text-purple-600', bg: 'bg-purple-50 dark:bg-purple-900/10 border-purple-200 dark:border-purple-800', icon: Smartphone },
                                    { id: 'gpay', name: 'GPay', color: 'text-blue-600', bg: 'bg-blue-50 dark:bg-blue-900/10 border-blue-200 dark:border-blue-800', icon: CreditCard },
                                    { id: 'paytm', name: 'Paytm', color: 'text-cyan-600', bg: 'bg-cyan-50 dark:bg-cyan-900/10 border-cyan-200 dark:border-cyan-800', icon: Smartphone },
                                    { id: 'upi', name: 'UPI', color: 'text-orange-600', bg: 'bg-orange-50 dark:bg-orange-900/10 border-orange-200 dark:border-orange-800', icon: CheckCircle },
                                ].map((method) => (
                                    <button
                                        key={method.id}
                                        type="button"
                                        onClick={() => handlePaymentSelect(method.id)}
                                        className={`flex items-center gap-3 p-3 rounded-xl border transition-all duration-300 relative overflow-hidden ${selectedPayment === method.id
                                            ? `${method.bg} ring-2 ring-offset-2 ring-offset-white dark:ring-offset-slate-900 ring-blue-500 shadow-md`
                                            : 'bg-slate-50 dark:bg-slate-950/50 border-slate-200 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-700'}`}
                                    >
                                        <div className={`p-2 rounded-lg bg-white dark:bg-slate-900 shadow-sm ${method.color}`}>
                                            <method.icon size={18} />
                                        </div>
                                        <span className={`text-sm font-semibold ${selectedPayment === method.id ? 'text-slate-900 dark:text-white' : 'text-slate-600 dark:text-slate-400'}`}>
                                            {method.name}
                                        </span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-lg rounded-xl shadow-lg shadow-blue-500/30 hover:shadow-blue-500/40 active:scale-95 transition-all flex items-center justify-center gap-2 group mt-6"
                        >
                            <span>Complete Registration</span>
                            <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </button>

                    </form>
                </div>
            </motion.div>
        </div>
    );
};

export default PaymentGateway;
