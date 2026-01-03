
import React, { useRef } from 'react';
import { AppMode, AppModule } from '../types';
import { ChevronLeft, ChevronRight, SkipBack, Play, SkipForward, Clock, Settings2 } from 'lucide-react';

interface TimelineProps {
  currentFrame: number;
  setCurrentFrame: (frame: number) => void;
  mode: AppMode;
  module?: AppModule;
}

const Timeline: React.FC<TimelineProps> = ({ currentFrame, setCurrentFrame, mode, module = AppModule.ANIMATION }) => {
  const totalFrames = 120;
  const frames = Array.from({ length: totalFrames + 1 }, (_, i) => i);
  const scrollRef = useRef<HTMLDivElement>(null);

  const themeColorsMap = {
    [AppModule.BLENDER]: 'bg-orange-600 hover:bg-orange-500 text-orange-400',
    [AppModule.AI]: 'bg-white hover:bg-neutral-200 text-white',
    [AppModule.VECTOR]: 'bg-red-600 hover:bg-red-500 text-red-400',
    [AppModule.ANIMATION]: 'bg-indigo-600 hover:bg-indigo-500 text-indigo-400',
  };

  const accentColorsMap = {
    [AppModule.BLENDER]: 'bg-orange-500',
    [AppModule.AI]: 'bg-white',
    [AppModule.VECTOR]: 'bg-red-500',
    [AppModule.ANIMATION]: 'bg-indigo-500',
  };

  const themeColors = themeColorsMap[module] || themeColorsMap[AppModule.ANIMATION];
  const accentColor = accentColorsMap[module] || accentColorsMap[AppModule.ANIMATION];
  
  const colorParts = themeColors.split(' ');
  const playBtnBg = colorParts[0] || 'bg-indigo-600';
  const playBtnHover = colorParts[1] || 'bg-indigo-500';
  const textColor = colorParts[2] || 'text-indigo-400';

  return (
    <div id="timeline-bar" className="h-40 bg-[#0a0a0a] border-t border-neutral-800 flex flex-col z-40">
      {/* Timeline Controls */}
      <div className="flex items-center justify-between px-6 py-2 border-b border-neutral-900 bg-neutral-900/50">
        <div className="flex items-center gap-4">
          <button className="text-neutral-500 hover:text-white"><SkipBack size={18} /></button>
          <button className={`w-10 h-10 rounded-full flex items-center justify-center transition-all shadow-lg shadow-black/40 ${playBtnBg} ${playBtnHover} ${module === AppModule.AI ? 'text-black' : 'text-white'}`}>
            <Play size={18} fill="currentColor" />
          </button>
          <button className="text-neutral-500 hover:text-white"><SkipForward size={18} /></button>
          
          <div className={`ml-4 flex items-center gap-2 px-3 py-1 bg-neutral-800 rounded text-xs font-mono ${textColor}`}>
            <Clock size={12} />
            <span>Frame: {currentFrame}</span>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-neutral-500">
          <span>0s</span>
          <div className="w-32 h-1 bg-neutral-800 rounded-full">
            <div className={`h-full rounded-full transition-all duration-300 ${accentColor}`} style={{ width: `${(currentFrame / 120) * 100}%` }}></div>
          </div>
          <span>5s</span>
        </div>

        <div className="flex items-center gap-4">
          {mode === AppMode.ADVANCED && (
            <button className="flex items-center gap-2 text-xs font-bold text-neutral-400 hover:text-white">
              <Settings2 size={14} />
              Configurações
            </button>
          )}
          <span className="text-xs font-bold text-neutral-600">24 FPS</span>
        </div>
      </div>

      {/* Frame Ruler */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-x-auto overflow-y-hidden relative bg-[#0d0d0d]"
      >
        <div className="flex items-start h-full pt-4 min-w-max px-20">
          {frames.map(f => (
            <div 
              key={f}
              onClick={() => setCurrentFrame(f)}
              className="flex flex-col items-center group cursor-pointer"
              style={{ width: '24px' }}
            >
              <div className={`text-[10px] font-mono mb-2 ${f % 10 === 0 ? 'text-neutral-400 font-bold' : 'text-transparent'}`}>
                {f}
              </div>
              <div className={`w-[1px] ${f % 10 === 0 ? 'h-6 bg-neutral-600' : 'h-3 bg-neutral-800'} transition-colors group-hover:bg-neutral-500`}></div>
              
              {f === currentFrame && (
                <div className="absolute top-0 w-1 bg-red-500 h-full z-10">
                  <div className="w-3 h-3 bg-red-500 rounded-full -ml-1 mt-6 shadow-lg shadow-red-900/50"></div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Timeline;
