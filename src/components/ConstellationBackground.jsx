import React, { useEffect, useRef } from 'react';

/**
 * ConstellationBackground - Logic Constellations Theme
 * 
 * Stars represent logic elements
 * - Stars twinkle based on quality
 * - Valid logic draws constellation lines
 * - Broken links fade
 * - Clarity affects overall structure
 */
const ConstellationBackground = ({ 
    clarity = 0,
    logicElements = [] // Array of {x, y, quality, label} objects
}) => {
    const canvasRef = useRef(null);
    const twinkleOffsetRef = useRef(0);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        let animationFrameId;
        let particles = [];

        // Chaos variables based on clarity (0 to 1)
        const chaos = 1 - clarity;

        const PARTICLE_COUNT = 60 + (chaos * 40); // More chaos = more noise
        const CONNECTION_DISTANCE = 120 + (clarity * 100); // Higher clarity = longer connections
        const SPEED_FACTOR = 0.15 + (chaos * 0.6); // Higher chaos = faster movement

        // Resize handling
        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        window.addEventListener('resize', resize);
        resize();

        // Star Particle Class (represents logic elements)
        class Star {
            constructor(x, y, quality = 0.5) {
                this.x = x;
                this.y = y;
                this.vx = (Math.random() - 0.5) * SPEED_FACTOR;
                this.vy = (Math.random() - 0.5) * SPEED_FACTOR;
                this.size = Math.random() * 2 + 1.5;
                this.quality = quality; // 0-1, affects twinkle and glow
                this.baseOpacity = 0.4 + (quality * 0.4);
                this.twinklePhase = Math.random() * Math.PI * 2;
            }

            update() {
                this.x += this.vx;
                this.y += this.vy;

                // Bounce off edges
                if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
                if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
            }

            draw(twinkleOffset) {
                // Twinkle effect based on quality
                // High quality = steady glow, low quality = flicker
                const twinkleIntensity = this.quality > 0.7 
                    ? 0.1  // Steady for good logic
                    : 0.3; // More twinkle for weak logic
                
                const twinkle = Math.sin(twinkleOffset + this.twinklePhase) * twinkleIntensity;
                const opacity = this.baseOpacity + twinkle;
                
                // Draw glow (larger for better quality)
                const glowSize = this.size * (2 + this.quality);
                const gradient = ctx.createRadialGradient(
                    this.x, this.y, 0,
                    this.x, this.y, glowSize
                );
                
                // Color based on quality
                const r = this.quality > 0.7 ? 147 : this.quality > 0.4 ? 100 : 59;
                const g = this.quality > 0.7 ? 197 : this.quality > 0.4 ? 149 : 130;
                const b = this.quality > 0.7 ? 253 : this.quality > 0.4 ? 237 : 246;
                
                gradient.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${opacity})`);
                gradient.addColorStop(0.5, `rgba(${r}, ${g}, ${b}, ${opacity * 0.5})`);
                gradient.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
                
                ctx.beginPath();
                ctx.arc(this.x, this.y, glowSize, 0, Math.PI * 2);
                ctx.fillStyle = gradient;
                ctx.fill();

                // Draw star core
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${Math.min(1, opacity + 0.3)})`;
                ctx.fill();
            }

            getQuality() {
                return this.quality;
            }
        }

        // Initialize background stars
        for (let i = 0; i < PARTICLE_COUNT; i++) {
            particles.push(new Star(
                Math.random() * canvas.width,
                Math.random() * canvas.height,
                Math.random() * 0.5 + 0.3 // Random quality for background stars
            ));
        }

        // Add logic element stars if provided
        const logicStars = logicElements.map(el => 
            new Star(el.x, el.y, el.quality || 0.5)
        );
        particles.push(...logicStars);

        // Animation Loop
        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Update twinkle offset
            twinkleOffsetRef.current += 0.05;

            // Update and draw stars
            particles.forEach(p => {
                p.update();
                p.draw(twinkleOffsetRef.current);
            });

            // Draw Constellation Lines (connections between stars)
            // Only connect stars with good quality
            particles.forEach((a, index) => {
                for (let j = index + 1; j < particles.length; j++) {
                    const b = particles[j];
                    const dx = a.x - b.x;
                    const dy = a.y - b.y;
                    const distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < CONNECTION_DISTANCE) {
                        // Quality threshold: only draw lines for good logic
                        const avgQuality = (a.getQuality() + b.getQuality()) / 2;
                        
                        if (avgQuality > 0.5 || clarity > 0.6) {
                            ctx.beginPath();
                            ctx.moveTo(a.x, a.y);
                            ctx.lineTo(b.x, b.y);

                            // Line opacity based on quality and distance
                            const distanceFactor = 1 - (distance / CONNECTION_DISTANCE);
                            const qualityFactor = avgQuality;
                            const opacity = distanceFactor * qualityFactor * (0.15 + (clarity * 0.35));
                            
                            ctx.strokeStyle = `rgba(147, 197, 253, ${opacity})`;
                            ctx.lineWidth = 0.5 + (clarity * 0.5) + (avgQuality * 0.5);
                            ctx.stroke();
                        }
                    }
                }
            });

            animationFrameId = requestAnimationFrame(animate);
        };

        animate();

        return () => {
            window.removeEventListener('resize', resize);
            cancelAnimationFrame(animationFrameId);
        };
    }, [clarity, logicElements]);

    return (
        <canvas
            ref={canvasRef}
            className="fixed top-0 left-0 w-full h-full pointer-events-none -z-10"
            style={{
                filter: `blur(${(1 - clarity) * 3}px)`,
                transition: 'filter 1.5s ease-in-out',
                background: 'linear-gradient(to bottom right, #0f172a, #1e293b, #334155)' // Deep space gradient
            }}
        />
    );
};

export default ConstellationBackground;
