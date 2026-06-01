"use client";

import React, { useEffect, useRef, useState } from "react";

export default function WaveGrid() {
  const canvasRef = useRef(null);
  const [mouseY, setMouseY] = useState(0.5);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let time = 0;
    let animationId;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const handleMouseMove = (e) => {
      setMouseY(e.clientY / window.innerHeight);
    };
    window.addEventListener("mousemove", handleMouseMove);

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      const gridSize = 40;
      const cols = Math.ceil(canvas.width / gridSize) + 1;
      const rows = Math.ceil(canvas.height / gridSize) + 1;
      
      time += 0.02;
      
      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const x = i * gridSize;
          const y = j * gridSize;
          
          // Vague basée sur la position Y et le temps
          const waveY = Math.sin(x * 0.02 + time) * 15 + Math.cos(j * 0.3 + time * 0.5) * 10;
          const finalY = y + waveY * (1 - Math.abs(mouseY - j/rows) * 2);
          
          // Couleur basée sur la position
          const colors = ["#4285F4", "#EA4335", "#FBBC05", "#34A853"];
          const colorIndex = Math.floor((x + finalY) * 0.01 + time) % colors.length;
          const opacity = 0.15 + Math.sin(x * 0.05 + time) * 0.05;
          
          ctx.beginPath();
          ctx.arc(x, finalY, 2, 0, Math.PI * 2);
          ctx.fillStyle = `${colors[colorIndex]}${Math.floor(opacity * 255).toString(16).padStart(2, '0')}`;
          ctx.fill();
          
          // Lignes horizontales
          ctx.beginPath();
          ctx.moveTo(x - gridSize/2, finalY);
          ctx.lineTo(x + gridSize/2, finalY);
          ctx.strokeStyle = `${colors[colorIndex]}20`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
      
      animationId = requestAnimationFrame(draw);
    };
    
    draw();
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [mouseY]);

  return <canvas ref={canvasRef} className="fixed inset-0 -z-10 w-full h-full" />;
}