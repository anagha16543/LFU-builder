import React from 'react';
import { ShieldCheck, AlertTriangle } from 'lucide-react';

const CoherenceScore = ({ scoreData }) => {
    if (!scoreData) return null;

    const { score, breakdown, summary } = scoreData;

    // Color coding based on score
    const scoreColor = score >= 80 ? 'text-green-600' : score >= 60 ? 'text-yellow-600' : 'text-red-600';
    const borderColor = score >= 80 ? 'border-green-200 bg-green-50' : score >= 60 ? 'border-yellow-200 bg-yellow-50' : 'border-red-200 bg-red-50';

    return (
        <div className={`rounded-xl border p-6 mb-6 ${borderColor}`}>
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                    <ShieldCheck size={32} className={scoreColor} />
                    <div>
                        <h3 className="text-xl font-bold text-gray-900">Logic Coherence Score</h3>
                        <p className="text-sm text-gray-600">AI-evaluated strength of your program logic</p>
                    </div>
                </div>
                <div className={`text-4xl font-black ${scoreColor}`}>
                    {score}<span className="text-xl text-gray-500 font-normal">/100</span>
                </div>
            </div>

            <p className="text-gray-800 mb-6 italic">"{summary}"</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Object.entries(breakdown || {}).map(([key, value]) => (
                    <div key={key} className="bg-white/60 p-3 rounded-lg flex justify-between items-center">
                        <span className="capitalize text-gray-700 font-medium">
                            {key.replace(/([A-Z])/g, ' $1').trim()}
                        </span>
                        <div className="w-32 bg-gray-200 rounded-full h-2.5">
                            <div
                                className={`h-2.5 rounded-full ${score >= 80 ? 'bg-green-500' : 'bg-yellow-500'}`}
                                style={{ width: `${value}%` }} // Assessing value as 0-10 or 0-100? Assuming 0-100 for simplicity in progress bar
                            ></div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CoherenceScore;
