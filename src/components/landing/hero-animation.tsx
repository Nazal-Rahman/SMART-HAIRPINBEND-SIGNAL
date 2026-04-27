"use client";

import { useRef, useEffect } from 'react';

export function HeroAnimation() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = canvas.offsetWidth;
    let height = canvas.offsetHeight;
    canvas.width = width;
    canvas.height = height;

    class Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = Math.random() * 0.5 - 0.25;
        this.vy = Math.random() * 0.5 - 0.25;
        this.radius = Math.random() * 1.5 + 0.5;
      }
      update() {
        this.x += this.vx;
        this.y += this.vy;
        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;
      }
      draw(context: CanvasRenderingContext2D) {
        context.beginPath();
        context.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        context.fillStyle = 'rgba(255, 140, 0, 0.25)';
        context.fill();
      }
    }

    const particles = Array.from({ length: Math.min(width * 0.1, 100) }, () => new Particle());

    const road = {
      width: 40,
      path: new Path2D(),
      draw(context: CanvasRenderingContext2D) {
        const roadWidth = this.width;
        const curveRadius = height * 0.35;
        const startX = width * 0.25;
        const startY = height * 0.4;
        const endX = startX + curveRadius;
        const endY = height;

        this.path = new Path2D();
        this.path.moveTo(0, startY);
        this.path.lineTo(startX, startY);
        this.path.arc(startX, startY + curveRadius, curveRadius, -Math.PI / 2, 0);
        this.path.lineTo(endX, endY);
        
        context.strokeStyle = '#1a1a2e';
        context.lineWidth = roadWidth;
        context.stroke(this.path);
        
        context.strokeStyle = 'rgba(255,255,255,0.1)';
        context.lineWidth = 1;
        context.stroke(this.path);
        
        context.save();
        context.setLineDash([10, 10]);
        context.strokeStyle = 'rgba(255,200,0,0.3)';
        context.stroke(this.path);
        context.restore();
      }
    };

    let car1 = { x: -20, y: height * 0.4, progress: 0, stopped: false };
    let car2 = { x: width * 0.25 + height * 0.35, y: height + 20, progress: 0, stopped: false };
    let signal1Red = false;
    let time = 0;

    const render = () => {
      time += 16; // approx 60fps
      
      width = canvas.offsetWidth;
      height = canvas.offsetHeight;
      canvas.width = width;
      canvas.height = height;

      ctx.clearRect(0, 0, width, height);

      // BG Glow
      const glow1 = ctx.createRadialGradient(width * 0.1, height * 0.2, 0, width * 0.1, height * 0.2, width * 0.4);
      glow1.addColorStop(0, 'rgba(255, 140, 0, 0.08)');
      glow1.addColorStop(1, 'transparent');
      ctx.fillStyle = glow1;
      ctx.fillRect(0, 0, width, height);

      const glow2 = ctx.createRadialGradient(width * 0.8, height * 0.9, 0, width * 0.8, height * 0.9, width * 0.5);
      glow2.addColorStop(0, 'rgba(255, 26, 26, 0.07)');
      glow2.addColorStop(1, 'transparent');
      ctx.fillStyle = glow2;
      ctx.fillRect(0, 0, width, height);

      particles.forEach(p => {
        p.update();
        p.draw(ctx);
      });
      
      road.draw(ctx);
      
      const path1Length = width * 0.25;
      const path2Length = Math.PI * (height * 0.35) / 2;
      const totalRoadLength = path1Length + path2Length + height;
      
      // Car 1 logic
      if (!car1.stopped) car1.progress += 2;
      if (car1.progress > totalRoadLength) car1.progress = -50;
      
      const car1Pos = getPosOnPath(car1.progress, width * 0.25, height * 0.4, height * 0.35);
      car1.x = car1Pos.x;
      car1.y = car1Pos.y;

      // Car 2 logic
      if (!car2.stopped) car2.progress += 1.8;
      if (car2.progress > totalRoadLength * 1.5) car2.progress = -50;

      const car2Pos = getPosOnPath(totalRoadLength - car2.progress, width * 0.25, height * 0.4, height * 0.35, true);
      car2.x = car2Pos.x;
      car2.y = car2Pos.y;

      // Signal Logic
      const car1Detection = car1.y > height * 0.3 && car1.x > width * 0.2;
      const car2Detection = car2.y > height * 0.3 && car2.y < height * 0.9 && car2.x > width * 0.2;
      
      signal1Red = car2Detection;
      car1.stopped = car2Detection && car1.x > width * 0.2 && car1.x < width * 0.25;

      const signal2Red = car1Detection;
      car2.stopped = car1Detection && car2.y > (height * 0.4 + height * 0.35) && car2.y < (height * 0.4 + height * 0.35 + 50);

      drawCar(ctx, car1.x, car1.y, car1Pos.angle, 'rgba(255, 140, 0, 1)');
      drawCar(ctx, car2.x, car2.y, car2Pos.angle, 'rgba(240, 238, 232, 1)');
      
      drawSignal(ctx, width * 0.25 - 30, height*0.4 - 30, signal1Red);
      drawSignal(ctx, width * 0.25 + height * 0.35 + 30, height*0.4 + height * 0.35 + 30, signal2Red);

      animationFrameId = window.requestAnimationFrame(render);
    };
    
    function getPosOnPath(progress: number, startX: number, startY: number, radius: number, reverse: boolean = false) {
        const path1Length = startX;
        const path2Length = Math.PI * radius / 2;
        
        let p = progress;
        if(reverse) {
            const total = path1Length + path2Length + (height - (startY + radius));
            p = total - progress;
        }

        if (p < path1Length) {
            return { x: p, y: startY, angle: 0 };
        } else if (p < path1Length + path2Length) {
            const angle = ((p - path1Length) / path2Length) * (Math.PI / 2) - Math.PI / 2;
            return {
                x: startX + Math.cos(angle) * radius,
                y: startY + radius + Math.sin(angle) * radius,
                angle: angle + Math.PI / 2
            };
        } else {
            return { x: startX + radius, y: startY + radius + (p - path1Length - path2Length), angle: Math.PI / 2 };
        }
    }

    function drawCar(context: CanvasRenderingContext2D, x:number, y:number, angle:number, color:string) {
      context.save();
      context.translate(x, y);
      context.rotate(angle);
      context.fillStyle = color;
      context.fillRect(-10, -5, 20, 10);
      
      // Headlights
      context.fillStyle = 'white';
      context.beginPath();
      context.arc(10, -2.5, 1.5, 0, 2 * Math.PI);
      context.arc(10, 2.5, 1.5, 0, 2 * Math.PI);
      context.fill();

      context.restore();
    }
    
    function drawSignal(context: CanvasRenderingContext2D, x:number, y:number, isRed:boolean) {
        context.fillStyle = '#444';
        context.fillRect(x-6, y-18, 12, 36);
        
        // Green
        context.beginPath();
        context.arc(x, y+12, 5, 0, 2 * Math.PI);
        context.fillStyle = isRed ? '#00552d' : '#00FF88';
        context.fill();
        if (!isRed) {
            context.shadowColor = '#00FF88';
            context.shadowBlur = 15;
            context.fill();
            context.shadowBlur = 0;
        }

        // Red
        context.beginPath();
        context.arc(x, y-12, 5, 0, 2 * Math.PI);
        context.fillStyle = isRed ? '#FF1A1A' : '#550a0a';
        context.fill();
        if (isRed) {
            context.shadowColor = '#FF1A1A';
            context.shadowBlur = 15;
            context.fill();
            context.shadowBlur = 0;
        }
    }

    const handleResize = () => {
      width = canvas.offsetWidth;
      height = canvas.offsetHeight;
      canvas.width = width;
      canvas.height = height;
      particles.length = 0;
      particles.push(...Array.from({ length: Math.min(width * 0.1, 100) }, () => new Particle()));
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        animationFrameId = window.requestAnimationFrame(render);
        window.addEventListener('resize', handleResize);
      } else {
        window.cancelAnimationFrame(animationFrameId);
        window.removeEventListener('resize', handleResize);
      }
    }, { threshold: 0.1 });

    observer.observe(canvas);
    handleResize();

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      observer.unobserve(canvas);
    };
  }, []);

  return <canvas ref={canvasRef} className="h-full w-full scanlines opacity-90" />;
}
