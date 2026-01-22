import React, { useState, useId } from 'react';
import { motion } from 'framer-motion';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { useParticleAttractor } from '../../context/ParticleContext';

const GlassCard = ({
    children,
    className,
    hoverEffect = true,
    onClick,
    ...props
}) => {
    // Generate unique ID for particle attractor
    const id = useId();
    const [isHovered, setIsHovered] = useState(false);

    // Register as attractor when hovered 
    // We only attract if it's an interactive card (has onClick or hoverEffect)
    const canAttract = hoverEffect || !!onClick;
    const attractorRef = useParticleAttractor(id, isHovered && canAttract, 1.5);

    return (
        <motion.div
            ref={attractorRef}
            onHoverStart={() => setIsHovered(true)}
            onHoverEnd={() => setIsHovered(false)}
            whileHover={hoverEffect ? {
                y: -4,
                backgroundColor: 'rgba(255, 255, 255, 0.06)',
                borderColor: 'rgba(255, 255, 255, 0.2)'
            } : {}}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className={twMerge(
                "custom-glass relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-xl shadow-[0_8px_30px_rgba(0,0,0,0.3)] transition-colors duration-300",
                className
            )}
            onClick={onClick}
            {...props}
        >
            {/* Inner Glow Gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent pointer-events-none" />

            <div className="relative z-10 hidden-scrollbar">
                {children}
            </div>

            {/* Subtle Pulse on Hover for interactive cards */}
            {isHovered && canAttract && (
                <div className="absolute inset-0 bg-accent-cyan/5 blur-xl pointer-events-none transition-opacity duration-500" />
            )}
        </motion.div>
    );
};

export default GlassCard;
