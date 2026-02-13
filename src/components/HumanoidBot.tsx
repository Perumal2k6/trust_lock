import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface HumanoidBotProps {
    activeField: string | null;
    guideMessage: string;
}

const HumanoidBot: React.FC<HumanoidBotProps> = ({ activeField, guideMessage }) => {
    const [position, setPosition] = useState({ top: 100, left: 0 });

    useEffect(() => {
        // Voice Logic
        const speak = () => {
            window.speechSynthesis.cancel();
            if (activeField && guideMessage) {
                const utterance = new SpeechSynthesisUtterance(guideMessage);
                const voices = window.speechSynthesis.getVoices();
                // Prefer robotic/standard voices
                const preferredVoice = voices.find(voice =>
                    voice.name.includes('Google US English') ||
                    voice.name.includes('Microsoft David') ||
                    voice.name.includes('Samantha')
                );
                if (preferredVoice) utterance.voice = preferredVoice;

                utterance.pitch = 1; // Robotic pitch
                utterance.rate = 1.1; // Slightly faster
                utterance.volume = 1;

                window.speechSynthesis.speak(utterance);
            }
        };

        speak();

        return () => {
            window.speechSynthesis.cancel();
        };
    }, [activeField, guideMessage]);

    useEffect(() => {
        if (activeField) {
            const element = document.getElementsByName(activeField)[0];
            if (element) {
                const rect = element.getBoundingClientRect();
                const container = document.getElementById('analysis-container');
                const containerRect = container?.getBoundingClientRect() || { top: 0, left: 0 };

                // Calculate position relative to container, positioned to the right of the input
                const relativeLeft = rect.left - containerRect.left;

                setPosition({
                    top: rect.top - containerRect.top + (rect.height / 2) - 80, // Center vertically (approx height of bot/bubble center)
                    left: relativeLeft + rect.width + 20 // 20px to the right of the input
                });
            }
        } else {
            setPosition(prev => ({ ...prev, left: -400 }));
        }
    }, [activeField]);

    return (
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-visible z-50">
            <AnimatePresence>
                {activeField && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{
                            opacity: 1,
                            scale: 1,
                            y: position.top,
                            x: position.left
                        }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        transition={{ type: "spring", stiffness: 100, damping: 20 }}
                        className="absolute w-64 pointer-events-auto"
                    >
                        {/* Speech Bubble */}
                        <div className="relative bg-slate-900/90 backdrop-blur-md border border-cyan-500/50 p-4 rounded-xl rounded-bl-none shadow-[0_0_20px_rgba(6,182,212,0.3)] mb-4">
                            <div className="absolute -bottom-2 left-4 w-4 h-4 bg-slate-900 border-b border-r border-cyan-500/50 transform rotate-45"></div>
                            <p className="text-cyan-400 font-mono text-sm typing-effect">
                                {guideMessage}
                            </p>
                        </div>

                        {/* Robot Visuals */}
                        <div className="relative w-40 h-40">
                            {/* User Provided Robot Image */}
                            <img
                                src="/robot.png"
                                alt="TrustBot"
                                loading="lazy"
                                className="w-full h-full object-contain filter drop-shadow-[0_0_10px_rgba(34,211,238,0.6)]"
                            />

                            {/* Hand Pointing - Adjusted Position */}
                            <motion.div
                                initial={{ x: 20, opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                className="absolute top-1/2 -left-8"
                            >
                                <div className="w-16 h-4 bg-gradient-to-r from-cyan-600 to-slate-800 rounded-full shadow-lg transform -rotate-12 flex items-center border border-cyan-500/30">
                                    <div className="absolute -left-1 w-4 h-4 bg-cyan-400 rounded-full shadow-[0_0_15px_rgba(34,211,238,0.8)] animate-pulse"></div>
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default HumanoidBot;
