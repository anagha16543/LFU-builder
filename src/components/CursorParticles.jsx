import React, { useEffect, useRef } from 'react';

/**
 * CursorParticles - Premium stardust particle system
 * 
 * Features:
 * - Particles emit from cursor position
 * - Particle density adapts to logic clarity score
 * - Smooth easing, never jittery
 * - Subtle glow, not fireworks
 * - Particles connect to nearby logic elements (stars)
 */
const CursorParticles = ({ 
    clarity = 0.5, // 0-1, affects particle count and behavior
    logicElements = [], // Array of {x, y, quality} objects representing logic elements
    enabled = true 
}) => {
    const canvasRef = useRef(null);
    const particlesRef = useRef([]);
    const mouseRef = useRef({ x: 0, y: 0 });
    const rafRef = useRef(null);

    useEffect(() => {
        if (!enabled) return;

        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        let particles = particlesRef.current;

        // Resize canvas
        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        resize();
        window.addEventListener('resize', resize);

        // Particle class
        class Particle {
            constructor(x, y) {
                this.x = x;
                this.y = y;
                this.vx = (Math.random() - 0.5) * 0.5;
                this.vy = (Math.random() - 0.5) * 0.5;
                this.life = 1.0; // Start at full life
                this.decay = 0.02 + Math.random() * 0.02; // Fade out speed
                this.size = Math.random() * 2 + 1;
                this.glow = Math.random() * 0.5 + 0.5; // Glow intensity
            }

            update() {
                this.x += this.vx;
                this.y += this.vy;
                this.life -= this.decay;
                // Gentle drift
                this.vx *= 0.98;
                this.vy *= 0.98;
            }

            draw() {
                if (this.life <= 0) return;

                const alpha = this.life * this.glow * (0.3 + clarity * 0.4);
                
                // Draw glow
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size * 2, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(147, 197, 253, ${alpha * 0.3})`; // Light blue glow
                ctx.fill();

                // Draw core particle
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
                ctx.fill();
            }

            isDead() {
                return this.life <= 0;
            }
        }

        // Track mouse position
        const handleMouseMove = (e) => {
            mouseRef.current = { x: e.clientX, y: e.clientY };
            
            // Emit particles based on clarity
            // Higher clarity = fewer, more focused particles
            // Lower clarity = more scattered particles
            const particleCount = clarity < 0.3 ? 3 : clarity < 0.7 ? 2 : 1;
            
            for (let i = 0; i < particleCount; i++) {
                particles.push(new Particle(
                    e.clientX + (Math.random() - 0.5) * 10,
                    e.clientY + (Math.random() - 0.5) * 10
                ));
            }
        };

        // Check if cursor is near a logic element
        const findNearestLogicElement = (x, y) => {
            let nearest = null;
            let minDist = Infinity;

            logicElements.forEach((element) => {
                const dx = element.x - x;
                const dy = element.y - y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                
                if (dist < 150 && dist < minDist) { // 150px attraction radius
                    minDist = dist;
                    nearest = element;
                }
            });

            return nearest;
        };

        // Animation loop
        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Update and draw particles
            particles = particles.filter(p => {
                p.update();
                p.draw();
                return !p.isDead();
            });

            // Attract particles to nearby logic elements
            const nearest = findNearestLogicElement(mouseRef.current.x, mouseRef.current.y);
            if (nearest) {
                particles.forEach(p => {
                    const dx = nearest.x - p.x;
                    const dy = nearest.y - p.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    
                    if (dist < 150) {
                        // Attract particles toward the element
                        const force = (150 - dist) / 150 * 0.1;
                        p.vx += (dx / dist) * force;
                        p.vy += (dy / dist) * force;

                        // Draw connection line if particle is close
                        if (dist < 80 && p.life > 0.5) {
                            ctx.beginPath();
                            ctx.moveTo(p.x, p.y);
                            ctx.lineTo(nearest.x, nearest.y);
                            const opacity = (1 - dist / 80) * p.life * 0.2;
                            ctx.strokeStyle = `rgba(147, 197, 253, ${opacity})`;
                            ctx.lineWidth = 1;
                            ctx.stroke();
                        }
                    }
                });

                // Draw connection from cursor to element if quality is good
                if (nearest.quality > 0.6) {
                    ctx.beginPath();
                    ctx.moveTo(mouseRef.current.x, mouseRef.current.y);
                    ctx.lineTo(nearest.x, nearest.y);
                    ctx.strokeStyle = `rgba(147, 197, 253, ${0.2 * nearest.quality})`;
                    ctx.lineWidth = 1.5;
                    ctx.stroke();
                }
            }

            particlesRef.current = particles;
            rafRef.current = requestAnimationFrame(animate);
        };

        window.addEventListener('mousemove', handleMouseMove);
        animate();

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('resize', resize);
            if (rafRef.current) {
                cancelAnimationFrame(rafRef.current);
            }
        };
    }, [clarity, logicElements, enabled]);

    if (!enabled) return null;

    return (
        <canvas
            ref={canvasRef}
            className="fixed top-0 left-0 w-full h-full pointer-events-none z-50"
            style={{
                mixBlendMode: 'screen'
            }}
        />
    );
};

export default CursorParticles;
