/**
 * Logic Quality Detection Utility
 * 
 * Calculates quality scores for different logic elements
 * Returns scores from 0-1 (0 = poor, 1 = excellent)
 */

/**
 * Calculate quality score for a problem statement
 */
export const calculateProblemQuality = (problem) => {
    if (!problem || problem.length < 10) return 0;
    
    let score = 0.3; // Base score for having something
    
    // Length check (not too short, not too long)
    if (problem.length > 20 && problem.length < 500) score += 0.2;
    
    // Check for specific language (system problem indicators)
    const systemIndicators = ['lack', 'absence', 'insufficient', 'inadequate', 'barrier', 'challenge'];
    const hasSystemLanguage = systemIndicators.some(ind => 
        problem.toLowerCase().includes(ind)
    );
    if (hasSystemLanguage) score += 0.2;
    
    // Check for vague language (penalize)
    const vagueWords = ['thing', 'stuff', 'maybe', 'perhaps', 'kind of'];
    const hasVagueLanguage = vagueWords.some(word => 
        problem.toLowerCase().includes(word)
    );
    if (hasVagueLanguage) score -= 0.1;
    
    return Math.max(0, Math.min(1, score));
};

/**
 * Calculate quality score for an outcome statement
 */
export const calculateOutcomeQuality = (outcome, problem) => {
    if (!outcome || outcome.length < 10) return 0;
    
    let score = 0.3;
    
    // Length check
    if (outcome.length > 20 && outcome.length < 300) score += 0.2;
    
    // Check for observable language
    const observableWords = ['demonstrate', 'show', 'increase', 'decrease', 'improve', 'achieve', 'attain'];
    const hasObservable = observableWords.some(word => 
        outcome.toLowerCase().includes(word)
    );
    if (hasObservable) score += 0.2;
    
    // Check for specificity (numbers, percentages)
    const hasNumbers = /\d+/.test(outcome);
    if (hasNumbers) score += 0.2;
    
    // Check alignment with problem
    if (problem) {
        const problemWords = problem.toLowerCase().split(/\s+/);
        const outcomeWords = outcome.toLowerCase().split(/\s+/);
        const commonWords = problemWords.filter(w => 
            w.length > 4 && outcomeWords.includes(w)
        );
        if (commonWords.length > 0) score += 0.1;
    }
    
    return Math.max(0, Math.min(1, score));
};

/**
 * Calculate quality score for stakeholder selection
 */
export const calculateStakeholderQuality = (stakeholders) => {
    if (!stakeholders || stakeholders.length === 0) return 0;
    
    let score = 0.2;
    
    // More stakeholders = better coverage (up to a point)
    if (stakeholders.length >= 2) score += 0.2;
    if (stakeholders.length >= 4) score += 0.2;
    if (stakeholders.length > 6) score -= 0.1; // Too many might be unfocused
    
    return Math.max(0, Math.min(1, score));
};

/**
 * Calculate quality score for practice changes
 */
export const calculatePracticeQuality = (practiceChanges) => {
    if (!practiceChanges || Object.keys(practiceChanges).length === 0) return 0;
    
    let score = 0.2;
    const entries = Object.values(practiceChanges);
    
    // Check if practice changes are filled
    const filledCount = entries.filter(p => p && p.length > 10).length;
    if (filledCount > 0) score += 0.3;
    if (filledCount >= 2) score += 0.2;
    if (filledCount >= 3) score += 0.2;
    
    // Check for action verbs
    const actionVerbs = ['implement', 'apply', 'use', 'adopt', 'practice', 'execute'];
    const hasActionVerbs = entries.some(p => 
        actionVerbs.some(verb => p.toLowerCase().includes(verb))
    );
    if (hasActionVerbs) score += 0.1;
    
    return Math.max(0, Math.min(1, score));
};

/**
 * Calculate quality score for interventions
 */
export const calculateInterventionQuality = (interventions) => {
    if (!interventions || interventions.length === 0) return 0;
    
    let score = 0.2;
    
    if (interventions.length >= 1) score += 0.3;
    if (interventions.length >= 2) score += 0.2;
    if (interventions.length >= 3) score += 0.2;
    
    // Check if interventions have names
    const namedCount = interventions.filter(i => i.name && i.name.length > 5).length;
    if (namedCount === interventions.length) score += 0.1;
    
    return Math.max(0, Math.min(1, score));
};

/**
 * Calculate quality score for indicators
 */
export const calculateIndicatorQuality = (indicators) => {
    if (!indicators) return 0;
    
    let score = 0.1;
    const outputCount = indicators.output?.length || 0;
    const outcomeCount = indicators.outcome?.length || 0;
    
    if (outputCount > 0) score += 0.3;
    if (outcomeCount > 0) score += 0.3;
    if (outputCount >= 2) score += 0.15;
    if (outcomeCount >= 2) score += 0.15;
    
    return Math.max(0, Math.min(1, score));
};

/**
 * Calculate overall logic quality from program data
 */
export const calculateOverallQuality = (data) => {
    if (!data) return 0;
    
    const problemQ = calculateProblemQuality(data.problem);
    const outcomeQ = calculateOutcomeQuality(data.outcome, data.problem);
    const stakeholderQ = calculateStakeholderQuality(data.stakeholders);
    const practiceQ = calculatePracticeQuality(data.practiceChanges);
    const interventionQ = calculateInterventionQuality(data.interventions);
    const indicatorQ = calculateIndicatorQuality(data.indicators);
    
    // Weighted average (problem and outcome are most important)
    const weights = {
        problem: 0.25,
        outcome: 0.25,
        stakeholder: 0.15,
        practice: 0.15,
        intervention: 0.10,
        indicator: 0.10
    };
    
    const overall = 
        problemQ * weights.problem +
        outcomeQ * weights.outcome +
        stakeholderQ * weights.stakeholder +
        practiceQ * weights.practice +
        interventionQ * weights.intervention +
        indicatorQ * weights.indicator;
    
    return Math.max(0, Math.min(1, overall));
};

/**
 * Get quality breakdown for all elements
 */
export const getQualityBreakdown = (data) => {
    if (!data) return {};
    
    return {
        problem: calculateProblemQuality(data.problem),
        outcome: calculateOutcomeQuality(data.outcome, data.problem),
        stakeholder: calculateStakeholderQuality(data.stakeholders),
        practice: calculatePracticeQuality(data.practiceChanges),
        intervention: calculateInterventionQuality(data.interventions),
        indicator: calculateIndicatorQuality(data.indicators),
        overall: calculateOverallQuality(data)
    };
};
