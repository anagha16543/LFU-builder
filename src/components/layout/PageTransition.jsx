import React, { useEffect } from 'react';
import { motion } from 'framer-motion';

const PageTransition = ({ children, className }) => {
    // Scroll to top on mount
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.98, filter: 'blur(4px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 0.98, filter: 'blur(2px)' }}
            transition={{
                duration: 0.5,
                ease: [0.22, 1, 0.36, 1] // Custom ease-out
            }}
            className={className}
        >
            {children}
        </motion.div>
    );
};

export default PageTransition;
