import React, { useEffect, useRef, useState } from 'react';
import { useParticleContext } from '../../context/ParticleContext';

const CursorParticles = ({ clarity = 0, enabled = true }) => {
    const canvasRef = useRef(null);
    const mouse = useRef({ x: -1000, y: -1000, active: false });
    const clarityRef = useRef(clarity);

    // Consume context for Attractors (Logic Pulse) and Global Focus
    const { attractors, isFocused } = useParticleContext();
    const attractorsRef = useRef(attractors);
    const isFocusedRef = useRef(isFocused);

    // Sync refs with context to access in animation loop
    useEffect(() => { attractorsRef.current = attractors; }, [attractors]);
    useEffect(() => { isFocusedRef.current = isFocused; }, [isFocused]);
    useEffect(() => { clarityRef.current = clarity; }, [clarity]);

    useEffect(() => {
        if (!enabled) return;

        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        let animationFrameId;

        let width = window.innerWidth;
        let height = window.innerHeight;

        const getParticleCount = () => {
            const base = width < 768 ? 100 : 350; // Increased density significantly (was 40/100 -> 80/250 -> 100/350)
            return Math.floor(base * (1 - (clarityRef.current * 0.4)));
        };

        let particles = [];
        const layers = [
            { speed: 0.2, size: 1.5, opacity: 0.15, gravityStrength: 0.02 },
            { speed: 0.4, size: 2.0, opacity: 0.25, gravityStrength: 0.05 },
            { speed: 0.7, size: 2.5, opacity: 0.40, gravityStrength: 0.10 }
        ];

        const resize = () => {
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = width;
            canvas.height = height;
            initParticles();
        };

        const initParticles = () => {
            particles = [];
            const count = getParticleCount();

            for (let i = 0; i < count; i++) {
                const layer = layers[Math.floor(Math.random() * layers.length)];
                particles.push({
                    x: Math.random() * width,
                    y: Math.random() * height,
                    vx: (Math.random() - 0.5) * layer.speed,
                    vy: (Math.random() - 0.5) * layer.speed,
                    originalVx: (Math.random() - 0.5) * layer.speed,
                    originalVy: (Math.random() - 0.5) * layer.speed,
                    size: layer.size * (0.8 + Math.random() * 0.4),
                    layer: layer,
                    friction: 0.96
                });
            }
        };

        const handleMouseMove = (e) => {
            const rect = canvas.getBoundingClientRect();
            mouse.current = {
                x: e.clientX - rect.left,
                y: e.clientY - rect.top,
                active: true
            };
        };

        const handleMouseLeave = () => {
            mouse.current.active = false;
        };

        const updateAndDraw = () => {
            if (!canvas) return; // safety
            ctx.clearRect(0, 0, width, height);

            const globalSpeedFactor = isFocusedRef.current ? 0.3 : 1.0;
            const globalOpacityFactor = isFocusedRef.current ? 0.5 : 1.0;
            const currentAttractors = attractorsRef.current;

            particles.forEach(p => {
                // 1. MOUSE GRAVITY (Base)
                if (mouse.current.active) {
                    const dx = mouse.current.x - p.x;
                    const dy = mouse.current.y - p.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    if (dist < 300) {
                        const force = (300 - dist) / 300;
                        const attraction = p.layer.gravityStrength * force * globalSpeedFactor;
                        p.vx += dx * 0.0005 * attraction;
                        p.vy += dy * 0.0005 * attraction;
                    }
                }

                // 2. LOGIC PULSE (Attractors) - "Particles curve gently toward that element"
                currentAttractors.forEach(attr => {
                    const dx = attr.x - p.x;
                    const dy = attr.y - p.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    // Larger radius for "Pulse" feeling
                    if (dist < 400) {
                        const force = (400 - dist) / 400;
                        // Strength prop can amplify effect for key CTAs
                        const attraction = p.layer.gravityStrength * force * 0.8 * attr.strength * globalSpeedFactor;
                        p.vx += dx * 0.0008 * attraction;
                        p.vy += dy * 0.0008 * attraction;
                    }
                });

                // 3. MOVEMENT
                p.x += p.vx * globalSpeedFactor;
                p.y += p.vy * globalSpeedFactor;

                // 4. FRICTION
                p.vx += (p.originalVx - p.vx) * 0.02;
                p.vy += (p.originalVy - p.vy) * 0.02;

                // 5. BOUNDARIES
                if (p.x < 0) p.x = width;
                if (p.x > width) p.x = 0;
                if (p.y < 0) p.y = height;
                if (p.y > height) p.y = 0;

                // 6. DRAW
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(164, 186, 199, ${p.layer.opacity * globalOpacityFactor})`;
                ctx.fill();
            });

            animationFrameId = requestAnimationFrame(updateAndDraw);
        };

        window.addEventListener('resize', resize);
        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('mouseleave', handleMouseLeave);

        resize(); // Init size immediately
        setTimeout(updateAndDraw, 100);

        return () => {
            window.removeEventListener('resize', resize);
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseleave', handleMouseLeave);
            if (animationFrameId) cancelAnimationFrame(animationFrameId);
        };
    }, [enabled]);

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 pointer-events-none z-0"
            style={{ zIndex: 0 }}
        />
    );
};

export default CursorParticles;
