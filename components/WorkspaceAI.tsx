
import React, { useState, useEffect } from 'react';
import { Play, Pause, RefreshCcw, Maximize, Brain, Video } from 'lucide-react';

const WorkspaceAI: React.FC = () => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (isGenerating) {
      const interval = setInterval(() => {
        setProgress(p => {
          if (p >= 100) {
            setIsGenerating(false);
            return 100;
          }
          return p + 1.5;
        });
      }, 50);
      return () => clearInterval(interval);
    }
  }, [isGenerating]);

  return (
    <div className="w-full h-full bg-[#050505] flex flex-col relative group">
      {/* Video Preview Canvas Area */}
      <div className="flex-1 flex items-center justify-center p-8 relative overflow-hidden">
        {/* Placeholder Video Render */}
        <div className="relative w-full aspect-video bg-neutral-900 rounded-2xl border border-white/5 overflow-hidden shadow-2xl flex items-center justify-center group/vid">
          {!isGenerating && progress < 100 && (
            <div className="text-center z-10">
              <Video size={64} className="text-white/20 mx-auto mb-4 animate-pulse" />
              <p className="text-neutral-500 text-xs font-bold uppercase tracking-widest">Aguardando Prompt do Sora 2</p>
            </div>
          )}

          {isGenerating && (
             <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 backdrop-blur-sm z-20">
                <div className="w-64 h-1 bg-neutral-800 rounded-full overflow-hidden mb-4">
                  <div className="h-full bg-white transition-all duration-300" style={{ width: `${progress}%` }} />
                </div>
                <span className="text-[10px] font-black uppercase text-white tracking-[0.3em]">Synthesizing Latent Frames: {Math.floor(progress)}%</span>
             </div>
          )}

          {progress === 100 && (
            <img 
              src="https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?q=80&w=2000&auto=format&fit=crop" 
              className="w-full h-full object-cover opacity-60" 
              alt="Generated Video Preview"
            />
          )}

          {/* Canvas Overlays (Motion Brushing) */}
          <div className="absolute inset-0 z-10 pointer-events-none border-2 border-white/5 m-4 rounded-xl"></div>
          
          <div className="absolute bottom-6 left-6 flex gap-3 z-30 opacity-0 group-hover/vid:opacity-100 transition-opacity">
            <button className="w-10 h-10 bg-white text-black rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-xl">
               <Play size={18} fill="currentColor" />
            </button>
            <button className="w-10 h-10 bg-neutral-800/80 backdrop-blur-md text-white rounded-full flex items-center justify-center border border-white/10">
               <Maximize size={16} />
            </button>
          </div>
        </div>

        {/* Latent Space Visualizer (Right Side Overlay) */}
        <div className="absolute right-12 top-12 bottom-12 w-32 bg-white/5 border border-white/10 rounded-3xl backdrop-blur-xl p-4 flex flex-col items-center">
          <Brain size={20} className="text-white/40 mb-6" />
          <div className="flex-1 w-full flex flex-col gap-1 items-center justify-center overflow-hidden">
            {Array.from({ length: 12 }).map((_, i) => (
              <div 
                key={i} 
                className="w-full h-1 bg-white/10 rounded-full" 
                style={{ opacity: Math.random(), transform: `scaleX(${0.5 + Math.random() * 0.5})` }}
              />
            ))}
          </div>
          <span className="text-[8px] font-black text-white/30 uppercase vertical-lr mt-6 tracking-[0.2em]">Neural Weights</span>
        </div>
      </div>

      {/* Control Bar */}
      <div className="h-16 bg-neutral-900/50 border-t border-neutral-800 flex items-center justify-between px-8 backdrop-blur-md">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-lg shadow-green-500/40" />
            <span className="text-[9px] font-black text-neutral-400 uppercase tracking-widest">ViDT Engine: Ready</span>
          </div>
          <div className="h-4 w-[1px] bg-neutral-800" />
          <div className="text-[10px] font-bold text-white/60">
            Res: <span className="text-white font-black">4K UHD</span>
          </div>
        </div>

        <button 
          onClick={() => { setProgress(0); setIsGenerating(true); }}
          disabled={isGenerating}
          className="bg-white text-black px-8 py-2 rounded-xl text-xs font-black uppercase tracking-widest flex items-center gap-2 hover:bg-neutral-200 transition-all disabled:opacity-50"
        >
          <RefreshCcw size={14} className={isGenerating ? 'animate-spin' : ''} />
          {isGenerating ? 'Synthesizing...' : 'Generate Scene'}
        </button>
      </div>

      {/* Style Override for Vertical Text */}
      <style>{`.vertical-lr { writing-mode: vertical-lr; }`}</style>
    </div>
  );
};

export default WorkspaceAI;
