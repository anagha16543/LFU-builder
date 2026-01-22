import React, { useRef, useEffect } from 'react';
import { ArrowRight, CheckCircle, Star } from 'lucide-react';
import { getQualityBreakdown } from '../utils/logicQuality';

const LogicChain = ({ data, onPositionsUpdate }) => {
    const containerRef = useRef(null);
    const elementPositionsRef = useRef([]);

    // Calculate quality for each element
    const quality = getQualityBreakdown(data);

    // Helper to get formatted content
    const getPracticeSummary = () => {
        const entries = Object.entries(data.practiceChanges || {});
        if (entries.length === 0) return "No practice changes defined";
        return entries.map(([sh, change]) => `${sh}: ${change}`).join('; ');
    };

    const getInterventionSummary = () => {
        if (!data.interventions || data.interventions.length === 0) return "No interventions defined";
        return data.interventions.map(i => i.name).join(', ');
    };

    const steps = [
        { 
            label: "Problem", 
            content: data.problem, 
            color: "bg-red-50 border-red-200 text-red-900",
            quality: quality.problem || 0
        },
        { 
            label: "Practice Change", 
            content: getPracticeSummary(), 
            color: "bg-orange-50 border-orange-200 text-orange-900",
            quality: quality.practice || 0
        },
        { 
            label: "Intervention", 
            content: getInterventionSummary(), 
            color: "bg-blue-50 border-blue-200 text-blue-900",
            quality: quality.intervention || 0
        },
        { 
            label: "Output", 
            content: (data.indicators?.output || []).join(', '), 
            color: "bg-purple-50 border-purple-200 text-purple-900",
            quality: quality.indicator || 0
        },
        { 
            label: "Outcome", 
            content: data.outcome, 
            color: "bg-green-50 border-green-200 text-green-900",
            quality: quality.outcome || 0
        }
    ];

    // Update element positions for cursor particles
    useEffect(() => {
        if (!containerRef.current) return;

        const updatePositions = () => {
            const container = containerRef.current;
            const elements = container.querySelectorAll('[data-logic-element]');
            
            const positions = Array.from(elements).map((el, i) => {
                const elRect = el.getBoundingClientRect();
                return {
                    x: elRect.left + elRect.width / 2,
                    y: elRect.top + elRect.height / 2,
                    quality: steps[i]?.quality || 0,
                    label: steps[i]?.label || ''
                };
            });
            
            elementPositionsRef.current = positions;
            
            // Notify parent component of positions
            if (onPositionsUpdate) {
                onPositionsUpdate(positions);
            }
        };

        // Initial update
        const timeoutId = setTimeout(updatePositions, 100);
        
        // Update on resize/scroll
        window.addEventListener('resize', updatePositions);
        window.addEventListener('scroll', updatePositions);

        return () => {
            clearTimeout(timeoutId);
            window.removeEventListener('resize', updatePositions);
            window.removeEventListener('scroll', updatePositions);
        };
    }, [data, steps, onPositionsUpdate]);

    // Expose positions for parent component (via ref callback if needed)
    // For now, we'll use a custom event or pass via props

    const getQualityColor = (q) => {
        if (q > 0.7) return 'text-green-500';
        if (q > 0.4) return 'text-yellow-500';
        return 'text-red-500';
    };

    const getQualityGlow = (q) => {
        if (q > 0.7) return 'shadow-lg shadow-green-200';
        if (q > 0.4) return 'shadow-md shadow-yellow-200';
        return 'shadow-sm shadow-red-200';
    };

    return (
        <div ref={containerRef} className="w-full overflow-x-auto py-6">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <CheckCircle size={20} className="text-green-600" />
                Logic Chain Visualization
            </h3>
            <div className="flex items-start gap-2 min-w-[800px]">
                {steps.map((step, i) => (
                    <React.Fragment key={i}>
                        <div 
                            data-logic-element
                            className={`flex-1 p-4 rounded-lg border-2 shadow-sm ${step.color} h-40 overflow-y-auto text-sm relative transition-all duration-300 ${getQualityGlow(step.quality)}`}
                            style={{
                                borderColor: step.quality > 0.7 ? '#86efac' : step.quality > 0.4 ? '#fde047' : '#fca5a5',
                                animation: step.quality < 0.4 ? 'flicker 2s infinite' : 'none'
                            }}
                        >
                            <div className="flex items-center justify-between mb-2">
                                <p className="font-bold uppercase text-xs opacity-70">{step.label}</p>
                                <Star 
                                    size={16} 
                                    className={getQualityColor(step.quality)}
                                    style={{
                                        opacity: step.quality,
                                        filter: `drop-shadow(0 0 ${step.quality * 4}px currentColor)`
                                    }}
                                />
                            </div>
                            <p className="">{step.content || "(Empty)"}</p>
                            {step.quality < 0.3 && (
                                <div className="absolute top-2 right-2 w-2 h-2 bg-red-400 rounded-full animate-pulse"></div>
                            )}
                        </div>
                        {i < steps.length - 1 && (
                            <div className="flex items-center justify-center h-40 relative">
                                <ArrowRight 
                                    size={24} 
                                    className={`text-gray-400 transition-colors duration-300 ${
                                        (step.quality > 0.5 && steps[i + 1]?.quality > 0.5) 
                                            ? 'text-blue-500' 
                                            : 'text-gray-300'
                                    }`}
                                />
                                {/* Connection quality indicator */}
                                {(step.quality > 0.5 && steps[i + 1]?.quality > 0.5) && (
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="w-full h-0.5 bg-gradient-to-r from-blue-400 to-blue-600 opacity-50"></div>
                                    </div>
                                )}
                            </div>
                        )}
                    </React.Fragment>
                ))}
            </div>
        </div>
    );
};

export default LogicChain;
