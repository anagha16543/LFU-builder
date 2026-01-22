import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ChevronRight, ChevronLeft, MapPin, Briefcase, Globe, Layers, BookOpen } from 'lucide-react';

import Navbar from '../components/Navbar';
import PageTransition from '../components/layout/PageTransition';
import AmbientBackground from '../components/layout/AmbientBackground';
import GlassCard from '../components/ui/GlassCard';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

import { useAuth } from '../context/AuthContext';

const Onboarding = () => {
    const navigate = useNavigate();
    const { user, login } = useAuth();
    const [step, setStep] = useState(0);
    const [data, setData] = useState({
        role: '',
        theme: '',
        geography: '',
        systemLevel: ''
    });

    const handleContinue = () => {
        if (step < steps.length - 1) {
            setStep(step + 1);
        } else {
            // Complete Onboarding
            const updatedUser = { ...user, ...data, hasOnboarded: true };
            login(updatedUser); // Update context and local storage
            // User requested to go directly to "Steps 1-4" (Program Setup) after onboarding
            navigate('/program/new');
        }
    };

    const handleBack = () => {
        if (step > 0) setStep(step - 1);
    };

    // Helper for specialized selection cards
    const SelectionCard = ({ label, value, selected, onClick, icon: Icon }) => (
        <GlassCard
            className={`p-4 cursor-pointer transition-all duration-300 flex items-center gap-4 group ${selected ? 'bg-accent-cyan/10 border-accent-cyan/50 shadow-[0_0_15px_rgba(6,182,212,0.2)]' : 'hover:bg-white/5'}`}
            onClick={onClick}
            hoverEffect={false} // Managed manually for selection state interaction
        >
            <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${selected ? 'bg-accent-cyan text-background-navy' : 'bg-white/5 text-text-secondary group-hover:bg-white/10'}`}>
                {Icon && <Icon size={20} />}
            </div>
            <div className="flex-1">
                <h4 className={`font-semibold ${selected ? 'text-text-primary' : 'text-text-secondary group-hover:text-text-primary'}`}>{label}</h4>
                <p className="text-xs text-text-secondary/60">{value}</p>
            </div>
            {selected && <div className="text-accent-cyan"><Check size={20} /></div>}
        </GlassCard>
    );

    const steps = [
        {
            title: 'Confirm Your Role',
            subtitle: 'What best describes your work?',
            content: (
                <div className="space-y-3">
                    {[
                        { id: 'Program', label: 'Program Design', desc: 'Designing and implementing interventions', icon: Briefcase },
                        { id: 'M&E', label: 'Monitoring & Evaluation', desc: 'Tracking metrics and impact', icon: Layers },
                        { id: 'Leadership', label: 'Leadership', desc: 'Strategy and fundraising', icon: Globe },
                    ].map((opt) => (
                        <SelectionCard
                            key={opt.id}
                            label={opt.label}
                            value={opt.desc}
                            selected={data.role === opt.id}
                            onClick={() => setData({ ...data, role: opt.id })}
                            icon={opt.icon}
                        />
                    ))}
                </div>
            )
        },
        {
            title: 'Your Work Context',
            subtitle: 'This helps AI tailor suggestions for you.',
            content: (
                <div className="space-y-6">
                    <div>
                        <label className="text-sm font-semibold text-text-secondary mb-2 block">Primary Theme</label>
                        <div className="grid grid-cols-2 gap-3">
                            {['Education', 'Health', 'Livelihoods', 'Governance'].map(theme => (
                                <button
                                    key={theme}
                                    onClick={() => setData({ ...data, theme })}
                                    className={`p-3 rounded-lg border text-sm font-medium transition-all ${data.theme === theme
                                        ? 'bg-accent-violet/20 border-accent-violet text-accent-violet'
                                        : 'bg-white/5 border-white/10 text-text-secondary hover:bg-white/10'}`}
                                >
                                    {theme}
                                </button>
                            ))}
                        </div>
                    </div>

                    <Input
                        label="Target Geography"
                        placeholder="e.g., Rural Rajasthan, Urban Slums..."
                        value={data.geography}
                        onChange={(e) => setData({ ...data, geography: e.target.value })}
                        startIcon={MapPin}
                    />

                    <div>
                        <label className="text-sm font-semibold text-text-secondary mb-2 block">System Level</label>
                        <select
                            className="w-full bg-background-charcoal/50 border border-white/10 rounded-xl px-4 py-3 text-text-primary focus:border-accent-cyan/50 focus:ring-1 focus:ring-accent-cyan/50 outline-none transition-colors appearance-none"
                            value={data.systemLevel}
                            onChange={(e) => setData({ ...data, systemLevel: e.target.value })}
                        >
                            <option value="" className="bg-background-navy text-text-secondary">Select Level</option>
                            <option value="School" className="bg-background-navy">School / Community</option>
                            <option value="Block" className="bg-background-navy">Block / Ward</option>
                            <option value="District" className="bg-background-navy">District</option>
                            <option value="State" className="bg-background-navy">State / National</option>
                        </select>
                    </div>
                </div>
            )
        },
        {
            title: 'How Clarity Works',
            subtitle: 'A structured approach to logic design.',
            content: (
                <div className="space-y-4">
                    <p className="text-text-secondary">You will complete 7 guided steps to build your framework:</p>
                    <div className="space-y-2 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                        {['Problem Definition', 'Student Outcome', 'Stakeholder Mapping', 'Practice Change', 'Intervention Design', 'Indicators and Evidence', 'Logic Review'].map((text, i) => (
                            <div key={i} className="flex items-center gap-3 p-3 bg-white/5 border border-white/5 rounded-lg">
                                <div className="w-6 h-6 bg-accent-indigo text-white rounded-full flex items-center justify-center font-bold text-xs">
                                    {i + 1}
                                </div>
                                <span className="text-sm font-medium text-text-primary">{text}</span>
                            </div>
                        ))}
                    </div>
                </div>
            )
        }
    ];

    return (
        <PageTransition className="min-h-screen flex flex-col font-sans text-text-primary">
            {/* Clarity increases slightly as they onboard */}
            <AmbientBackground clarity={0.3 + (step * 0.1)} />
            <Navbar />

            <div className="flex-1 flex items-center justify-center p-4 md:p-8 relative z-10">
                <div className="w-full max-w-lg">
                    {/* Progress Indicator */}
                    <div className="flex gap-2 mb-8 justify-center">
                        {steps.map((_, i) => (
                            <motion.div
                                key={i}
                                initial={false}
                                animate={{
                                    backgroundColor: i <= step ? '#4DEEEA' : 'rgba(255,255,255,0.1)',
                                    width: i === step ? 32 : 8
                                }}
                                className="h-2 rounded-full"
                            />
                        ))}
                    </div>

                    <AnimatePresence mode="wait">
                        <motion.div
                            key={step}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.3 }}
                        >
                            <GlassCard className="p-8 md:p-10 shadow-[0_0_50px_rgba(0,0,0,0.5)]">
                                <div className="mb-8 text-center">
                                    <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400 mb-2">
                                        {steps[step].title}
                                    </h2>
                                    <p className="text-text-secondary">{steps[step].subtitle}</p>
                                </div>

                                <div className="mb-10 min-h-[300px]">
                                    {steps[step].content}
                                </div>

                                <div className="flex gap-4">
                                    {step > 0 && (
                                        <Button
                                            variant="ghost"
                                            onClick={handleBack}
                                        >
                                            Back
                                        </Button>
                                    )}
                                    <Button
                                        onClick={handleContinue}
                                        className="flex-1 shadow-lg shadow-accent-cyan/20"
                                        disabled={step === 0 && !data.role} // basic validation example
                                    >
                                        {step < steps.length - 1 ? (
                                            <>Continue <ChevronRight size={18} className="ml-1" /></>
                                        ) : (
                                            <>Get Started <BookOpen size={18} className="ml-1" /></>
                                        )}
                                    </Button>
                                </div>
                            </GlassCard>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </PageTransition>
    );
};

export default Onboarding;
