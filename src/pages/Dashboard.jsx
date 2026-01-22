import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Edit3, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

import Navbar from '../components/Navbar';
import PageTransition from '../components/layout/PageTransition';
import AmbientBackground from '../components/layout/AmbientBackground';
import GlassCard from '../components/ui/GlassCard';
import Button from '../components/ui/Button';

const Dashboard = () => {
    const navigate = useNavigate();
    const [programs, setPrograms] = useState([]);

    useEffect(() => {
        const storedPrograms = JSON.parse(localStorage.getItem('lfa_programs') || '[]');
        setPrograms(storedPrograms);
    }, []);

    const handleDeleteAll = () => {
        if (confirm('Are you sure you want to delete all programs? This cannot be undone.')) {
            localStorage.removeItem('lfa_programs');
            setPrograms([]);
        }
    };

    return (
        <PageTransition className="min-h-screen font-sans text-text-primary">
            {/* Dashboard = Organized = High Clarity */}
            <AmbientBackground clarity={1} />
            <Navbar />

            <div className="max-w-6xl mx-auto p-6 md:p-12 relative z-10 animate-in fade-in duration-700">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
                    <div>
                        <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">Your Programs</h2>
                        <p className="text-text-secondary mt-1">Manage and edit your logical frameworks.</p>
                    </div>
                    <div className="flex gap-3">
                        {programs.length > 0 && (
                            <Button variant="ghost" className="text-red-400 hover:bg-red-900/10 hover:text-red-300" onClick={handleDeleteAll}>
                                <Trash2 size={18} className="mr-2" /> Clear All
                            </Button>
                        )}
                        <Button onClick={() => navigate('/program/new')} className="shadow-[0_0_20px_rgba(6,182,212,0.4)]">
                            <Plus size={20} className="mr-2" /> New Program
                        </Button>
                    </div>
                </div>

                {programs.length === 0 ? (
                    <GlassCard className="p-16 text-center border-dashed border-white/10 bg-white/[0.02]">
                        <div className="w-20 h-20 rounded-full bg-accent-cyan/10 flex items-center justify-center mx-auto mb-6 text-accent-cyan animate-pulse">
                            <Plus size={40} />
                        </div>
                        <h3 className="text-xl font-semibold mb-2 text-text-primary">No programs yet</h3>
                        <p className="text-text-secondary mb-8 max-w-md mx-auto">
                            Start by creating your first Logical Framework Approach (LFA) to structure your impact clearly.
                        </p>
                        <Button onClick={() => navigate('/program/new')}>
                            Start Design
                        </Button>
                    </GlassCard>
                ) : (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <AnimatePresence>
                            {programs.map((prog, i) => (
                                <motion.div
                                    key={prog.id || i}
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: i * 0.1 }}
                                    whileHover={{ y: -5 }}
                                >
                                    <GlassCard
                                        className="p-6 h-full flex flex-col cursor-pointer group hover:bg-white/[0.08] transition-colors"
                                        onClick={() => navigate(`/program/${prog.id || i}`, { state: { program: prog } })}
                                    >
                                        <div className="flex justify-between items-start mb-4">
                                            <div className="w-10 h-10 rounded-lg bg-accent-indigo/30 flex items-center justify-center text-accent-cyan">
                                                <Edit3 size={20} />
                                            </div>
                                            <div className="text-xs font-mono text-text-secondary bg-black/20 px-2 py-1 rounded">
                                                {prog.completion || 0}%
                                            </div>
                                        </div>

                                        <h3 className="text-lg font-bold text-text-primary mb-2 line-clamp-1 group-hover:text-accent-cyan transition-colors">
                                            {prog.name || "Untitled Program"}
                                        </h3>
                                        <p className="text-sm text-text-secondary mb-6 line-clamp-2 flex-grow">
                                            {prog.problem || "No problem defined yet."}
                                        </p>

                                        <div className="flex items-center text-accent-cyan text-sm font-medium group-hover:translate-x-1 transition-transform">
                                            Continue Editing <ArrowRight size={16} className="ml-1" />
                                        </div>
                                    </GlassCard>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                )}
            </div>
        </PageTransition>
    );
};

export default Dashboard;
