import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, ChevronLeft, Sparkles, Target, Zap, Flag, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import Navbar from '../components/Navbar';
import PageTransition from '../components/layout/PageTransition';
import AmbientBackground from '../components/layout/AmbientBackground';
import GlassCard from '../components/ui/GlassCard';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

const ProgramSetup = () => {
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        problem: '',
        targetGroup: '',
        intervention: '',
        outcome: ''
    });

    const totalSteps = 4;

    const handleChange = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleNext = () => {
        if (step < totalSteps) {
            setStep(step + 1);
        } else {
            handleGenerate();
        }
    };

    const handleBack = () => {
        if (step > 1) {
            setStep(step - 1);
        }
    };

    const handleGenerate = async () => {
        setLoading(true);
        // Simulate "thinking" time for calmness
        await new Promise(resolve => setTimeout(resolve, 800));

        const id = crypto.randomUUID();
        const newProgram = {
            id,
            problem: formData.problem,
            targetedGroup: formData.targetGroup, // Kept key consistent if backend expects it, but usually standardizing is better
            intervention: formData.intervention,
            outcome: formData.outcome,
            // also standardizing name based on intervention
            name: formData.intervention.substring(0, 30) + (formData.intervention.length > 30 ? '...' : ''),
            dateCreated: new Date().toISOString()
        };

        const programs = JSON.parse(localStorage.getItem('lfa_programs') || '[]');
        programs.push(newProgram);
        localStorage.setItem('lfa_programs', JSON.stringify(programs));

        // Direct to LFA Result Page (Skipping Workflow as per user request)
        navigate(`/lfa/${id}`, { state: { program: newProgram } });
    };

    const isStepValid = () => {
        switch (step) {
            case 1: return formData.problem.length > 5;
            case 2: return formData.targetGroup.length > 3;
            case 3: return formData.intervention.length > 5;
            case 4: return formData.outcome.length > 5;
            default: return false;
        }
    };

    const stepsConfig = {
        1: {
            icon: HelpCircle,
            color: "text-red-400 bg-red-400/10",
            title: "What is the core problem?",
            desc: "Describe the challenge you are trying to solve. Be specific about the negative situation.",
            field: "problem",
            placeholder: "e.g., Low literacy rates in rural primary schools due to lack of reading materials...",
            textarea: true
        },
        2: {
            icon: Target,
            color: "text-blue-400 bg-blue-400/10",
            title: "Who is most affected?",
            desc: "Identify the specific groups or communities suffering from this problem.",
            field: "targetGroup",
            placeholder: "e.g., Primary school students (grades 1-5) and teachers in District X...",
            textarea: false
        },
        3: {
            icon: Zap,
            color: "text-accent-violet bg-accent-violet/10",
            title: "What is your proposed solution?",
            desc: "Describe the main activities or intervention you plan to implement.",
            field: "intervention",
            placeholder: "e.g., Launch a 'Read & Rise' initiative with teacher training...",
            textarea: true
        },
        4: {
            icon: Flag,
            color: "text-green-400 bg-green-400/10",
            title: "What is the desired change?",
            desc: "What does success look like? Describe the positive outcome.",
            field: "outcome",
            placeholder: "e.g., 30% increase in student reading proficiency scores within 12 months...",
            textarea: false
        }
    };

    const currentStopInfo = stepsConfig[step];
    const CurrentIcon = currentStopInfo.icon;

    return (
        <PageTransition className="min-h-screen font-sans text-text-primary flex flex-col">
            <AmbientBackground />
            <Navbar />

            <div className="flex-1 flex flex-col justify-center max-w-3xl mx-auto w-full p-6 z-10">
                {/* Progress */}
                <div className="mb-8">
                    <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-text-secondary mb-3">
                        <span>Step {step} of {totalSteps}</span>
                        <span>{Math.round((step / totalSteps) * 100)}% Complete</span>
                    </div>
                    <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${(step / totalSteps) * 100}%` }}
                            transition={{ duration: 0.5 }}
                            className="h-full bg-accent-cyan"
                        />
                    </div>
                </div>

                <GlassCard className="p-8 md:p-12 relative overflow-hidden backdrop-blur-2xl">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={step}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.3 }}
                        >
                            <div className="flex items-center gap-4 mb-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
                                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${currentStopInfo.color}`}>
                                    <CurrentIcon size={28} />
                                </div>
                                <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                                    {currentStopInfo.title}
                                </h2>
                            </div>

                            <p className="text-lg text-text-secondary mb-8 leading-relaxed">
                                {currentStopInfo.desc}
                            </p>

                            <div className="mb-10">
                                {currentStopInfo.textarea ? (
                                    <textarea
                                        autoFocus
                                        className="w-full h-40 bg-background-charcoal/50 border border-white/10 rounded-xl p-5 text-xl text-text-primary placeholder:text-text-secondary/30 focus:border-accent-cyan/50 focus:ring-1 focus:ring-accent-cyan/50 outline-none transition-all resize-none shadow-inner"
                                        placeholder={currentStopInfo.placeholder}
                                        value={formData[currentStopInfo.field]}
                                        onChange={(e) => handleChange(currentStopInfo.field, e.target.value)}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' && !e.shiftKey) {
                                                e.preventDefault();
                                                if (isStepValid()) handleNext();
                                            }
                                        }}
                                    />
                                ) : (
                                    <input
                                        autoFocus
                                        className="w-full bg-background-charcoal/50 border border-white/10 rounded-xl p-5 text-xl text-text-primary placeholder:text-text-secondary/30 focus:border-accent-cyan/50 focus:ring-1 focus:ring-accent-cyan/50 outline-none transition-all shadow-inner"
                                        placeholder={currentStopInfo.placeholder}
                                        value={formData[currentStopInfo.field]}
                                        onChange={(e) => handleChange(currentStopInfo.field, e.target.value)}
                                        onKeyDown={(e) => e.key === 'Enter' && isStepValid() && handleNext()}
                                    />
                                )}
                            </div>
                        </motion.div>
                    </AnimatePresence>

                    <div className="flex justify-between items-center pt-8 border-t border-white/5">
                        <Button
                            variant="ghost"
                            onClick={handleBack}
                            disabled={step === 1}
                            className={step === 1 ? "invisible" : ""}
                        >
                            <ChevronLeft size={20} className="mr-2" /> Back
                        </Button>

                        <Button
                            onClick={handleNext}
                            disabled={!isStepValid()}
                            isLoading={loading}
                            size="lg"
                            className="shadow-xl shadow-accent-cyan/10"
                        >
                            {step === totalSteps ? (
                                <>Generate <Sparkles size={20} className="ml-2" /></>
                            ) : (
                                <>Continue <ChevronRight size={20} className="ml-2" /></>
                            )}
                        </Button>
                    </div>
                </GlassCard>
            </div>
        </PageTransition>
    );
};

export default ProgramSetup;
