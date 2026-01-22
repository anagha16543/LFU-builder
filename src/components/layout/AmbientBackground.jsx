import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import CursorParticles from './CursorParticles';

const AmbientBackground = ({ clarity = 0 }) => {
    // Listen for global focus state
    const [isFocused, setIsFocused] = useState(false);

    useEffect(() => {
        const handleFocus = (e) => {
            if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
                setIsFocused(true);
            }
        };
        const handleBlur = () => {
            setIsFocused(false);
        };

        window.addEventListener('focusin', handleFocus);
        window.addEventListener('focusout', handleBlur);
        return () => {
            window.removeEventListener('focusin', handleFocus);
            window.removeEventListener('focusout', handleBlur);
        };
    }, []);

    return (
        <div className="fixed inset-0 -z-50 overflow-hidden bg-[#0A0F1C]">
            {/* Deep gradient base */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#0A0F1C] via-[#111827] to-[#1E1B4B] opacity-90" />

            {/* Canvas Particle System (Cursor Gravity, Parallax, Focus Lock) */}
            <CursorParticles clarity={clarity} isFocused={isFocused} />

            {/* Moving Gradient Orbs - Slowed down further for "Calm" */}
            <motion.div
                animate={{
                    x: [0, 50, 0],
                    y: [0, -30, 0],
                    opacity: [0.1, 0.2, 0.1],
                }}
                transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
                className="absolute top-[-20%] left-[-10%] w-[70vw] h-[70vw] rounded-full bg-accent-cyan/5 blur-[150px]"
            />

            <motion.div
                animate={{
                    x: [0, -50, 0],
                    y: [0, 30, 0],
                    opacity: [0.1, 0.15, 0.1],
                }}
                transition={{ duration: 50, repeat: Infinity, ease: "linear", delay: 5 }}
                className="absolute rotate-12 top-[20%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-accent-violet/5 blur-[120px]"
            />

            {/* Noise Texture */}
            <div className="absolute inset-0 opacity-[0.02] pointer-events-none"
                style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.8\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")' }}
            />
        </div>
    );
};

export default AmbientBackground;
