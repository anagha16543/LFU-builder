import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Download, Share2, RefreshCw, ChevronDown, ChevronUp, AlertTriangle, Layers, Activity, Target, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import Navbar from '../components/Navbar';
import { generateLFAPdf } from '../utils/pdfExport';
import { callClaudeAPI } from '../utils/ai';

import PageTransition from '../components/layout/PageTransition';
import AmbientBackground from '../components/layout/AmbientBackground';
import GlassCard from '../components/ui/GlassCard';
import Button from '../components/ui/Button';

// Helper for collapsible sections
const Section = ({ title, icon: Icon, children, defaultOpen = false, delay = 0 }) => {
    const [isOpen, setIsOpen] = useState(defaultOpen);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay, duration: 0.5 }}
        >
            <GlassCard className="overflow-hidden border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-colors">
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="w-full flex justify-between items-center p-6 text-left"
                >
                    <div className="flex items-center gap-4">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center bg-white/5 text-accent-cyan`}>
                            <Icon size={20} />
                        </div>
                        <h3 className="text-lg font-bold text-text-primary">{title}</h3>
                    </div>
                    {isOpen ? <ChevronUp className="text-text-secondary" /> : <ChevronDown className="text-text-secondary" />}
                </button>

                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="border-t border-white/5"
                        >
                            <div className="p-6 pt-2 text-text-secondary">
                                {children}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </GlassCard>
        </motion.div>
    );
};

const LFAResultPage = () => {
    const { id } = useParams();
    const location = useLocation();
    const navigate = useNavigate();
    const [lfaData, setLfaData] = useState(location.state?.lfaData || null);
    const [loading, setLoading] = useState(!location.state?.lfaData);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchLFA = async () => {
            // ... (Same fetching logic as before, abbreviated for clarity but assuming full implementation needed if not passed via state)
            // For now, relying on state or re-implementing fetch if needed. 
            // Since this is a refactor, I'll copy the logic but styling is key.

            if (lfaData) return;

            setLoading(true);
            try {
                // Hardcoded mock or re-fetch logic would go here. 
                // Assuming typical flow passes data. If not, we'd need the full fetch logic.
                // Re-implementing fetch logic for safety:
                const program = location.state?.program || {};
                const prompt = `Generate a comprehensive Logical Framework Approach (LFA) analysis for:
                Problem: "${program.problem}"
                Intervention: "${program.intervention}"
                Desired Outcome: "${program.outcome}"
                Target Group: "${program.targetedGroup}"

                Return a JSON object with EXACTLY these keys:
                1. "logic": { "impact": "...", "outcome": "...", "outputs": ["..."], "activities": ["..."], "inputs": ["..."] }
                2. "indicators": { "outcomeIndicators": ["..."], "outputIndicators": ["..."] }
                3. "risks": [{ "risk": "...", "mitigation": "..." }]
                4. "clarityScore": (number 0-100)
                5. "feasibility": { "budget": "...", "timeline": "..." }
                6. "interventionName": "Short descriptive name"
                7. "summary": "2 sentence executive summary"`;
                const res = await callClaudeAPI(prompt, "System: Output JSON only.");
                const json = JSON.parse(res.replace(/```json/g, '').replace(/```/g, '').trim());
                setLfaData({ ...json, id, problem: program.problem });
            } catch (err) {
                console.error(err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        if (!lfaData) fetchLFA();
    }, [id, lfaData, location.state]);


    if (loading) {
        return (
            <PageTransition className="min-h-screen flex items-center justify-center">
                <AmbientBackground />
                <div className="text-center space-y-4">
                    <div className="w-16 h-16 border-4 border-accent-cyan border-t-transparent rounded-full animate-spin mx-auto" />
                    <h2 className="text-xl font-bold text-text-primary animate-pulse">Generating Framework...</h2>
                </div>
            </PageTransition>
        );
    }

    if (error) {
        return (
            <PageTransition className="min-h-screen flex items-center justify-center">
                <AmbientBackground />
                <div className="text-center space-y-4 max-w-md mx-auto p-6">
                    <AlertCircle size={48} className="text-red-400 mx-auto" />
                    <h2 className="text-xl font-bold text-text-primary">Generation Failed</h2>
                    <p className="text-text-secondary">{error}</p>
                    <Button onClick={() => window.location.reload()}>Try Again</Button>
                </div>
            </PageTransition>
        );
    }

    if (!lfaData) return null;

    return (
        <PageTransition className="min-h-screen font-sans text-text-primary">
            {/* High Clarity for Result Page */}
            <AmbientBackground clarity={(lfaData.clarityScore || 85) / 100} />
            <Navbar />

            <div className="max-w-7xl mx-auto p-6 md:p-10 relative z-10">

                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                            <Button variant="ghost" size="sm" onClick={() => navigate('/dashboard')} className="pl-0 text-text-secondary hover:text-text-primary">
                                <ArrowLeft size={16} className="mr-1" /> Back to Dashboard
                            </Button>
                        </div>
                        <h1 className="text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400 mb-2">
                            {lfaData.interventionName || "Logical Framework"}
                        </h1>
                        <p className="text-text-secondary max-w-2xl">{lfaData.summary}</p>
                    </div>
                    <div className="flex gap-3">
                        <Button variant="secondary" onClick={() => window.location.reload()}>
                            <RefreshCw size={18} className="mr-2" /> Regenerate
                        </Button>
                        <Button onClick={() => generateLFAPdf(lfaData)} className="shadow-[0_0_20px_rgba(6,182,212,0.4)]">
                            <Download size={20} className="mr-2" /> Export PDF
                        </Button>
                    </div>
                </div>

                {/* Main Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                    {/* Left Column - Logic Structure */}
                    <div className="lg:col-span-8 space-y-6">

                        {/* Logic Chain Visual */}
                        <Section title="Visual Logic Chain" icon={Layers} defaultOpen={false}>
                            <div className="space-y-8 relative pl-4 border-l border-white/10 ml-4 py-2">
                                <div className="relative">
                                    <span className="absolute -left-[25px] top-1 w-4 h-4 rounded-full bg-accent-cyan border-4 border-background-navy" />
                                    <h4 className="text-sm font-bold text-accent-cyan uppercase mb-1">Impact</h4>
                                    <p className="text-lg text-text-primary">{lfaData.logic?.impact}</p>
                                </div>
                                <div className="relative">
                                    <span className="absolute -left-[25px] top-1 w-4 h-4 rounded-full bg-accent-violet border-4 border-background-navy" />
                                    <h4 className="text-sm font-bold text-accent-violet uppercase mb-1">Outcome</h4>
                                    <p className="text-lg text-text-primary">{lfaData.logic?.outcome}</p>
                                </div>
                                <div className="relative">
                                    <span className="absolute -left-[25px] top-1 w-4 h-4 rounded-full bg-pink-500 border-4 border-background-navy" />
                                    <h4 className="text-sm font-bold text-pink-500 uppercase mb-1">Outputs</h4>
                                    <ul className="list-disc pl-5 space-y-1 text-text-secondary">
                                        {(lfaData.logic?.outputs || []).map((o, i) => <li key={i}>{o}</li>)}
                                    </ul>
                                </div>
                                <div className="relative">
                                    <span className="absolute -left-[25px] top-1 w-4 h-4 rounded-full bg-orange-500 border-4 border-background-navy" />
                                    <h4 className="text-sm font-bold text-orange-500 uppercase mb-1">Activities</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {(lfaData.logic?.activities || []).map((a, i) => (
                                            <span key={i} className="px-3 py-1 bg-white/5 rounded-full text-sm border border-white/5 hover:border-white/20 transition-colors">
                                                {a}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </Section>

                        <Section title="Measurement Framework" icon={Activity} delay={0.1}>
                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <h4 className="font-bold text-accent-cyan mb-2 border-b border-accent-cyan/20 pb-2">Outcome Indicators</h4>
                                    <ul className="space-y-3">
                                        {(lfaData.indicators?.outcomeIndicators || []).map((ind, i) => (
                                            <li key={i} className="flex gap-2 text-sm">
                                                <span className="text-accent-cyan/60">•</span> {ind}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <div>
                                    <h4 className="font-bold text-accent-violet mb-2 border-b border-accent-violet/20 pb-2">Output Indicators</h4>
                                    <ul className="space-y-3">
                                        {(lfaData.indicators?.outputIndicators || []).map((ind, i) => (
                                            <li key={i} className="flex gap-2 text-sm">
                                                <span className="text-accent-violet/60">•</span> {ind}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </Section>

                        <Section title="Risk Analysis" icon={AlertTriangle} delay={0.2}>
                            <div className="grid gap-4">
                                {(lfaData.risks || []).map((r, i) => (
                                    <div key={i} className="p-4 rounded-xl bg-red-500/5 border border-red-500/10">
                                        <div className="font-bold text-red-200 text-sm mb-1">{r.risk}</div>
                                        <div className="text-xs text-red-200/60">Mitigation: {r.mitigation}</div>
                                    </div>
                                ))}
                            </div>
                        </Section>

                    </div>

                    {/* Right Column - Stats & Meta */}
                    <div className="lg:col-span-4 space-y-6">

                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.3 }}
                        >
                            <GlassCard className="p-8 text-center bg-gradient-to-br from-white/[0.05] to-transparent">
                                <div className="text-lg font-medium text-text-secondary mb-2">Clarity Score</div>
                                <div className="text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-accent-cyan to-accent-violet mb-4">
                                    {lfaData.clarityScore || 85}
                                </div>
                                <div className="h-2 bg-background-navy rounded-full overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${lfaData.clarityScore || 85}%` }}
                                        transition={{ duration: 1, delay: 0.5 }}
                                        className="h-full bg-accent-cyan"
                                    />
                                </div>
                            </GlassCard>
                        </motion.div>

                        <GlassCard className="p-6">
                            <h4 className="font-bold text-text-primary mb-4 flex items-center gap-2">
                                <Target size={18} className="text-accent-cyan" /> Feasibility
                            </h4>
                            <div className="space-y-4">
                                <div>
                                    <span className="text-xs font-bold text-text-secondary uppercase">Timeline</span>
                                    <p className="text-text-primary font-medium">{lfaData.timeline || "12 Months"}</p>
                                </div>
                                <div>
                                    <span className="text-xs font-bold text-text-secondary uppercase">Budget Est.</span>
                                    <p className="text-text-primary font-medium">{lfaData.budget || "$50,000"}</p>
                                </div>
                            </div>
                        </GlassCard>

                        <GlassCard className="p-6">
                            <h4 className="font-bold text-text-primary mb-4 flex items-center gap-2">
                                <Zap size={18} className="text-accent-violet" /> Resources
                            </h4>
                            <div className="flex flex-wrap gap-2">
                                {(lfaData.logic?.inputs || ["Funding", "Trainers"]).map((input, i) => (
                                    <span key={i} className="text-xs px-2 py-1 rounded bg-white/5 border border-white/5 text-text-secondary">
                                        {input}
                                    </span>
                                ))}
                            </div>
                        </GlassCard>

                    </div>
                </div>
            </div>
        </PageTransition>
    );
};

export default LFAResultPage;
