
import React, { useRef, useState, useEffect } from 'react';
import { Vector2, Path } from '../types';
import { simplifyPath } from '../utils/math.ts';

interface Workspace2DProps {
  precisionMode?: boolean;
}

const Workspace2D: React.FC<Workspace2DProps> = ({ precisionMode = false }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [currentPath, setCurrentPath] = useState<Vector2[]>([]);
  const [paths, setPaths] = useState<Path[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Grid sutil no modo precisão
    if (precisionMode) {
      ctx.strokeStyle = '#ffffff08';
      ctx.lineWidth = 0.5;
      for (let i = 0; i < canvas.width; i += 20) {
        ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, canvas.height); ctx.stroke();
      }
      for (let i = 0; i < canvas.height; i += 20) {
        ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(canvas.width, i); ctx.stroke();
      }
    }

    paths.forEach(path => {
      if (path.points.length < 2) return;
      ctx.beginPath();
      ctx.strokeStyle = path.color;
      ctx.lineWidth = path.width;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.moveTo(path.points[0].x, path.points[0].y);
      for (let i = 1; i < path.points.length; i++) {
        ctx.lineTo(path.points[i].x, path.points[i].y);
      }
      ctx.stroke();

      // Renderização de Âncoras e Alças (Illustrator Style)
      if (precisionMode) {
        path.points.forEach((p, idx) => {
          ctx.fillStyle = '#6366f1';
          ctx.fillRect(p.x - 3, p.y - 3, 6, 6);
          ctx.strokeStyle = '#fff';
          ctx.strokeRect(p.x - 3, p.y - 3, 6, 6);
        });
      }
    });

    if (currentPath.length > 1) {
      ctx.beginPath();
      ctx.strokeStyle = precisionMode ? '#6366f1' : '#fff';
      ctx.lineWidth = precisionMode ? 1 : 2;
      ctx.lineCap = 'round';
      ctx.moveTo(currentPath[0].x, currentPath[0].y);
      currentPath.forEach(p => ctx.lineTo(p.x, p.y));
      ctx.stroke();
    }
  }, [paths, currentPath, precisionMode]);

  const startDrawing = (e: React.MouseEvent | React.TouchEvent) => {
    setIsDrawing(true);
    const pos = getMousePos(e);
    setCurrentPath([pos]);
  };

  const draw = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing) return;
    const pos = getMousePos(e);
    setCurrentPath(prev => [...prev, pos]);
  };

  const stopDrawing = () => {
    if (!isDrawing) return;
    setIsDrawing(false);
    
    const simplified = simplifyPath(currentPath, precisionMode ? 0.5 : 2.5);
    
    const newPath: Path = {
      id: Date.now().toString(),
      points: simplified,
      color: '#ffffff',
      width: precisionMode ? 1.5 : 2
    };

    setPaths(prev => [...prev, newPath]);
    setCurrentPath([]);
  };

  const getMousePos = (e: React.MouseEvent | React.TouchEvent): Vector2 => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    let clientX, clientY;
    if ('touches' in e) {
      clientX = e.touches[0].clientX; clientY = e.touches[0].clientY;
    } else {
      clientX = (e as any).clientX; clientY = (e as any).clientY;
    }
    return { x: clientX - rect.left, y: clientY - rect.top };
  };

  useEffect(() => {
    const resizeCanvas = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      canvas.width = canvas.parentElement?.clientWidth || 0;
      canvas.height = canvas.parentElement?.clientHeight || 0;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    return () => window.removeEventListener('resize', resizeCanvas);
  }, []);

  return (
    <div className="w-full h-full relative group">
      <canvas
        ref={canvasRef}
        onMouseDown={startDrawing}
        onMouseMove={draw}
        onMouseUp={stopDrawing}
        onMouseLeave={stopDrawing}
        className="w-full h-full cursor-crosshair opacity-80 hover:opacity-100 transition-opacity"
      />
      
      {precisionMode && (
        <div className="absolute top-4 right-4 bg-indigo-600/20 text-indigo-400 text-[10px] font-black px-3 py-1 rounded border border-indigo-500/30 uppercase tracking-widest backdrop-blur-md">
           Vector Precision Engine: Active
        </div>
      )}
    </div>
  );
};

export default Workspace2D;
