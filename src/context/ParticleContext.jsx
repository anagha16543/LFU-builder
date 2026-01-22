import React, { createContext, useContext, useState, useCallback } from 'react';

const ParticleContext = createContext({
    attractors: [],
    addAttractor: () => { },
    removeAttractor: () => { },
    isFocused: false,
    setIsFocused: () => { }
});

export const ParticleProvider = ({ children }) => {
    const [attractors, setAttractors] = useState([]);
    const [isFocused, setIsFocused] = useState(false);

    const addAttractor = useCallback((id, x, y, strength = 1) => {
        setAttractors(prev => {
            const exists = prev.find(a => a.id === id);
            if (exists && exists.x === x && exists.y === y) return prev;
            return [...prev.filter(a => a.id !== id), { id, x, y, strength }];
        });
    }, []);

    const removeAttractor = useCallback((id) => {
        setAttractors(prev => prev.filter(a => a.id !== id));
    }, []);

    return (
        <ParticleContext.Provider value={{ attractors, addAttractor, removeAttractor, isFocused, setIsFocused }}>
            {children}
        </ParticleContext.Provider>
    );
};

export const useParticleContext = () => useContext(ParticleContext);

// Hook for components to register themselves
export const useParticleAttractor = (id, enabled = false, strength = 1) => {
    const { addAttractor, removeAttractor } = useParticleContext();
    const ref = React.useRef(null);

    React.useEffect(() => {
        if (!enabled || !ref.current) {
            removeAttractor(id);
            return;
        }

        const rect = ref.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        addAttractor(id, centerX, centerY, strength);

        // Optional: Update on scroll/resize? expensive. 
        // For hover effects, we can assume stationary or re-calc on mouseenter.
    }, [enabled, id, strength, addAttractor, removeAttractor]);

    return ref;
};
