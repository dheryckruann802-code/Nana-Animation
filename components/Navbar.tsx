
import React from 'react';
import { AppModule, AppMode } from '../types';
import { ChevronLeft, Box, PenTool, PlayCircle, Brain, Sparkles } from 'lucide-react';

interface NavbarProps {
  activeModule: AppModule;
  setActiveModule: (module: AppModule) => void;
  appMode: AppMode;
  setAppMode: (mode: AppMode) => void;
  setView: (view: 'landing' | 'editor') => void;
}

const Navbar: React.FC<NavbarProps> = ({ activeModule, setActiveModule, appMode, setAppMode, setView }) => {
  return (
    <nav className="h-14 bg-[#0a0a0a] border-b border-neutral-800 flex items-center justify-between px-6 z-50">
      <div className="flex items-center gap-6">
        <button onClick={() => setView('landing')} className="text-neutral-500 hover:text-white flex items-center gap-1 text-[10px] font-black uppercase tracking-widest">
          <ChevronLeft size={14} /> Back
        </button>
        
        <div className="h-6 w-[1px] bg-neutral-800 mx-2"></div>

        {/* Module Switcher */}
        <div className="flex items-center gap-1 bg-neutral-900/50 p-1 rounded-xl border border-neutral-800">
          <button 
            onClick={() => setActiveModule(AppModule.BLENDER)}
            className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-[10px] font-black uppercase transition-all ${activeModule === AppModule.BLENDER ? 'bg-orange-600 text-white shadow-lg shadow-orange-900/20' : 'text-neutral-500 hover:text-orange-400'}`}
          >
            <Box size={14} /> Nana Blender
          </button>

          <button 
            onClick={() => setActiveModule(AppModule.AI)}
            className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-[10px] font-black uppercase transition-all ${activeModule === AppModule.AI ? 'bg-white text-black shadow-lg shadow-white/20' : 'text-neutral-500 hover:text-white'}`}
          >
            <Sparkles size={14} /> Nana Ai
          </button>

          <button 
            onClick={() => setActiveModule(AppModule.VECTOR)}
            className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-[10px] font-black uppercase transition-all ${activeModule === AppModule.VECTOR ? 'bg-red-600 text-white shadow-lg shadow-red-900/20' : 'text-neutral-500 hover:text-red-400'}`}
          >
            <PenTool size={14} /> Nana Vector
          </button>
          
          <button 
            onClick={() => setActiveModule(AppModule.ANIMATION)}
            className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-[10px] font-black uppercase transition-all ${activeModule === AppModule.ANIMATION ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/20' : 'text-neutral-500 hover:text-indigo-400'}`}
          >
            <PlayCircle size={14} /> Nana Animation
          </button>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex gap-1 text-[9px] font-bold text-neutral-600 uppercase mr-4">
          <span className={appMode === AppMode.PREMIUM ? 'text-indigo-400' : ''}>Premium License</span>
        </div>
        <div className="w-8 h-8 rounded-full bg-neutral-800 border border-neutral-700 flex items-center justify-center overflow-hidden">
           <img src="https://api.dicebear.com/7.x/bottts/svg?seed=Nana" alt="User" />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
