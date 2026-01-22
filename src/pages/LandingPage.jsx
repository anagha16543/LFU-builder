import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Layers, Target, FileCheck } from 'lucide-react';
import { motion } from 'framer-motion';

import PageTransition from '../components/layout/PageTransition';
import AmbientBackground from '../components/layout/AmbientBackground';
import GlassCard from '../components/ui/GlassCard';
import Button from '../components/ui/Button';

const LandingPage = () => {
    const navigate = useNavigate();

    const features = [
        {
            icon: Target,
            title: "Define Problem",
            description: "Start with the core system challenge."
        },
        {
            icon: Layers,
            title: "Map System Change",
            description: "Design outcomes and interventions."
        },
        {
            icon: FileCheck,
            title: "Export Logic",
            description: "Get funder-ready frameworks."
        }
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    };

    return (
        <PageTransition className="min-h-screen relative font-sans text-text-primary">
            <AmbientBackground clarity={0.5} />

            {/* Navbar Placeholder */}
            <nav className="absolute top-0 w-full p-6 flex justify-between items-center z-10 glass-panel border-b border-white/5 bg-transparent">
                <div className="text-2xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-accent-cyan to-accent-violet">
                    Clarity
                </div>
                <div className="flex gap-4">
                    <Button variant="ghost" size="sm" onClick={() => navigate('/auth?mode=login')}>Login</Button>
                    <Button variant="primary" size="sm" onClick={() => navigate('/auth?mode=signup')}>Sign Up</Button>
                </div>
            </nav>

            <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 text-center pt-32 md:pt-40">
                <motion.div variants={itemVariants} className="space-y-6">
                    <div className="inline-block px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-accent-cyan mb-4">
                        New: Structured Calm Design System
                    </div>
                    <h1 className="text-5xl md:text-8xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400 mb-6 drop-shadow-[0_0_30px_rgba(255,255,255,0.2)]">
                        Design Impact <br /> Without Chaos
                    </h1>
                    <p className="text-xl text-text-secondary max-w-2xl mx-auto">
                        The professional operating system for NGOs and policy designers. Turn complex problems into clear, fundable logical frameworks.
                    </p>
                    <div className="flex justify-center gap-4 pt-4">
                        <Button size="lg" onClick={() => navigate('/auth?mode=signup')} className="gap-2">
                            Start Building <ArrowRight size={20} />
                        </Button>
                        <Button variant="secondary" size="lg" onClick={() => navigate('/auth?mode=login')}>
                            View Demo
                        </Button>
                    </div>
                </motion.div>
            </div>

            {/* Features Grid */}
            <motion.div variants={itemVariants} className="grid md:grid-cols-3 gap-6 mt-16 pb-10">
                {features.map((feature, index) => (
                    <GlassCard key={index} className="p-6 text-left hover:bg-white/[0.05]">
                        <div className="w-12 h-12 rounded-xl bg-accent-cyan/10 flex items-center justify-center text-accent-cyan mb-4">
                            <feature.icon size={24} />
                        </div>
                        <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                        <p className="text-sm text-text-secondary">{feature.description}</p>
                    </GlassCard>
                ))}
            </motion.div>
        </PageTransition>
    );
};

export default LandingPage;
