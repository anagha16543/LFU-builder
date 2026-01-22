import React, { useState, useId } from 'react';
import { motion } from 'framer-motion';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { useParticleAttractor } from '../../context/ParticleContext';

const Button = ({
    children,
    variant = 'primary',
    size = 'md',
    className,
    isLoading,
    ...props
}) => {
    // Generate unique ID for particle attractor
    const id = useId();
    const [isHovered, setIsHovered] = useState(false);

    // Register as attractor when hovered (and not loading/disabled)
    // Strength varies by variant: primary is stronger
    const strength = variant === 'primary' ? 2.5 : 1.5;
    const attractorRef = useParticleAttractor(id, isHovered && !props.disabled && !isLoading, strength);

    // Variants
    const variants = {
        primary: "bg-accent-cyan/90 hover:bg-accent-cyan text-background-navy font-semibold shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:shadow-[0_0_30px_rgba(6,182,212,0.5)] border border-accent-cyan/50",
        secondary: "bg-white/5 hover:bg-white/10 text-text-primary border border-white/10 backdrop-blur-md",
        ghost: "bg-transparent hover:bg-white/5 text-text-secondary hover:text-text-primary",
        danger: "bg-red-500/10 hover:bg-red-500/20 text-red-200 border border-red-500/30"
    };

    const sizes = {
        sm: "px-3 py-1.5 text-sm",
        md: "px-6 py-2.5 text-base",
        lg: "px-8 py-3.5 text-lg"
    };

    return (
        <motion.button
            ref={attractorRef}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onHoverStart={() => setIsHovered(true)}
            onHoverEnd={() => setIsHovered(false)}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
            className={twMerge(
                "relative rounded-lg flex items-center justify-center gap-2 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed",
                variants[variant],
                sizes[size],
                className
            )}
            disabled={isLoading}
            {...props}
        >
            {isLoading && (
                <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
            )}
            {children}

            {/* Logic Pulse Visual Wave (Optional extra visual) */}
            {isHovered && !isLoading && (
                <motion.div
                    layoutId={`pulse-${id}`}
                    className="absolute inset-0 rounded-lg ring-2 ring-accent-cyan/30"
                    initial={{ opacity: 0, scale: 1 }}
                    animate={{ opacity: [0, 1, 0], scale: [1, 1.1, 1.2] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                />
            )}
        </motion.button>
    );
};

export default Button;
