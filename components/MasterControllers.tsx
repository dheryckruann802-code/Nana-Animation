
import React, { useState } from 'react';
import { Target, Move } from 'lucide-react';

const MasterControllers: React.FC = () => {
  const [joystick, setJoystick] = useState({ x: 0, y: 0 });

  return (
    <div className="absolute top-10 right-10 z-30 flex flex-col gap-4 pointer-events-none">
      {/* Head Rotation Joystick */}
      <div className="bg-black/40 backdrop-blur-md p-3 border border-neutral-700/50 rounded-2xl pointer-events-auto">
        <div className="flex items-center gap-2 mb-3 px-1">
          <Target size={12} className="text-indigo-400" />
          <span className="text-[9px] font-black uppercase tracking-widest text-neutral-300">Head Turn 360</span>
        </div>
        <div className="w-24 h-24 bg-neutral-900/80 rounded-full relative border border-neutral-800 flex items-center justify-center">
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '12px 12px' }}></div>
          <div 
            className="w-8 h-8 bg-indigo-600 rounded-full shadow-lg shadow-indigo-900/50 cursor-grab active:cursor-grabbing flex items-center justify-center border-2 border-white/20 transition-transform hover:scale-110"
            style={{ transform: `translate(${joystick.x}px, ${joystick.y}px)` }}
            onMouseDown={(e) => {
              // Simulação de arraste
              console.log("Master Controller Active");
            }}
          >
            <Move size={14} className="text-white/80" />
          </div>
        </div>
      </div>

      {/* Expression Slider */}
      <div className="bg-black/40 backdrop-blur-md p-3 border border-neutral-700/50 rounded-2xl pointer-events-auto">
        <div className="flex items-center gap-2 mb-3 px-1">
          <span className="text-[9px] font-black uppercase tracking-widest text-neutral-300">Eye Expression</span>
        </div>
        <div className="w-24 flex flex-col gap-2">
          <input 
            type="range" 
            className="w-full accent-indigo-500 bg-neutral-800 h-1.5 rounded-full appearance-none" 
            onChange={(e) => console.log("Slider Master Control:", e.target.value)}
          />
          <div className="flex justify-between text-[8px] font-bold text-neutral-500 uppercase">
             <span>Sad</span>
             <span>Happy</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MasterControllers;
