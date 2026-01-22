import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const Input = ({ className, label, error, StartIcon, ...props }) => {
    return (
        <div className="w-full space-y-1.5">
            {label && (
                <label className="text-sm font-medium text-text-secondary ml-1 block">
                    {label}
                </label>
            )}
            <div className="relative group">
                {StartIcon && (
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary group-focus-within:text-accent-cyan transition-colors duration-300">
                        <StartIcon size={18} />
                    </div>
                )}
                <input
                    className={twMerge(
                        "w-full bg-background-charcoal/50 border border-white/10 rounded-xl px-4 py-3 text-text-primary placeholder:text-text-secondary/40 outline-none transition-all duration-300",
                        "focus:border-accent-cyan/50 focus:bg-background-charcoal focus:shadow-[0_0_15px_rgba(6,182,212,0.1)]",
                        "hover:border-white/20",
                        StartIcon && "pl-10",
                        error && "border-red-500/50 focus:border-red-500/70 focus:shadow-[0_0_15px_rgba(239,68,68,0.1)]",
                        className
                    )}
                    {...props}
                />
            </div>
            {error && (
                <p className="text-xs text-red-300 ml-1 animate-pulse">
                    {error}
                </p>
            )}
        </div>
    );
};

export default Input;
