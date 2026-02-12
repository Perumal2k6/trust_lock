import React, { useEffect, useRef } from 'react';

const NeuralBackground = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const resizeCanvas = () => {
            const parent = canvas.parentElement;
            if (parent) {
                canvas.width = parent.clientWidth;
                canvas.height = parent.clientHeight;
            }
        };

        // Initial resize
        resizeCanvas();

        let width = canvas.width;
        let height = canvas.height;

        const particles: Particle[] = [];

        // Dynamic configuration based on size
        const calculateConfig = () => {
            const area = width * height;
            // Ensure at least a few particles
            const count = Math.max(15, Math.floor(area / 10000));
            const dist = Math.min(width, height) / 2.5;
            return { count, dist };
        }

        let config = calculateConfig();
        const speed = 0.2;

        class Particle {
            x: number;
            y: number;
            vx: number;
            vy: number;
            size: number;

            constructor() {
                this.x = Math.random() * width;
                this.y = Math.random() * height;
                this.vx = (Math.random() - 0.5) * speed;
                this.vy = (Math.random() - 0.5) * speed;
                this.size = Math.random() * 2 + 1.5;
            }

            update() {
                this.x += this.vx;
                this.y += this.vy;

                if (this.x < 0 || this.x > width) this.vx *= -1;
                if (this.y < 0 || this.y > height) this.vy *= -1;
            }

            draw() {
                if (!ctx) return;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fillStyle = '#22c55e'; // Green-500
                ctx.fill();
            }
        }

        const init = () => {
            particles.length = 0;
            config = calculateConfig();
            for (let i = 0; i < config.count; i++) {
                particles.push(new Particle());
            }
        };

        const animate = () => {
            if (!ctx) return;
            ctx.clearRect(0, 0, width, height);

            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    if (dist < config.dist) {
                        ctx.beginPath();
                        const opacity = 1 - dist / config.dist;
                        ctx.strokeStyle = `rgba(34, 197, 94, ${opacity})`;
                        ctx.lineWidth = 1;
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.stroke();
                    }
                }
            }

            particles.forEach(p => {
                p.update();
                p.draw();
            });

            requestAnimationFrame(animate);
        };

        const resizeObserver = new ResizeObserver(() => {
            resizeCanvas();
            width = canvas.width;
            height = canvas.height;
            init();
        });

        if (canvas.parentElement) {
            resizeObserver.observe(canvas.parentElement);
        }

        init();
        animate();

        return () => {
            resizeObserver.disconnect();
        };
    }, []);

    return (
        <canvas ref={canvasRef} className="absolute inset-0 z-0 pointer-events-none opacity-20" />
    );
};

export default NeuralBackground;
