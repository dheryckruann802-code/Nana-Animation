
import React from 'react';
import { 
  PenTool, Box, Layers, MousePointer2, Eraser, Sparkles, Maximize2, Torus, Activity,
  Pen, MousePointer, Spline, Type, Scaling, Target, Scissors, Combine,
  Video, Camera, Scan, Brush, Wind, Wand2
} from 'lucide-react';
import { AppModule } from '../types';

interface SidebarProps {
  activeModule: AppModule;
}

const Sidebar: React.FC<SidebarProps> = ({ activeModule }) => {
  const getTools = () => {
    switch(activeModule) {
      case AppModule.BLENDER:
        return [
          { icon: <MousePointer2 size={18} />, label: 'Object Selection', id: 'b-select' },
          { icon: <Box size={18} />, label: 'Add Mesh', id: 'b-mesh' },
          { icon: <Activity size={18} />, label: 'Sculpt Mode', id: 'b-sculpt' },
          { icon: <Target size={18} />, label: 'Transform Gizmo', id: 'b-gizmo' },
        ];
      case AppModule.AI:
        return [
          { icon: <Video size={18} />, label: 'Prompt-to-Video', id: 'ai-gen' },
          { icon: <Brush size={18} />, label: 'Motion Brushing', id: 'ai-brush' },
          { icon: <Camera size={18} />, label: 'Cinematic Camera', id: 'ai-camera' },
          { icon: <Scan size={18} />, label: 'Layer Decomposition', id: 'ai-layer' },
          { icon: <Wind size={18} />, label: 'Fluid Simulator', id: 'ai-physics' },
          { icon: <Wand2 size={18} />, label: 'Generative In-Paint', id: 'ai-paint' },
        ];
      case AppModule.VECTOR:
        return [
          { icon: <MousePointer size={18} />, label: 'Direct Selection (A)', id: 'v-direct' },
          { icon: <PenTool size={18} />, label: 'Pen Tool (P)', id: 'v-pen' },
          { icon: <Scaling size={18} />, label: 'Width Tool', id: 'v-width' },
          { icon: <Combine size={18} />, label: 'Pathfinder', id: 'v-path' },
        ];
      default:
        return [
          { icon: <Pen size={18} />, label: 'Brush (B)', id: 'a-brush' },
          { icon: <Eraser size={18} />, label: 'Eraser (E)', id: 'a-eraser' },
          { icon: <Layers size={18} />, label: 'Onion Skin', id: 'a-onion' },
          { icon: <Type size={18} />, label: 'Text', id: 'a-text' },
        ];
    }
  };

  const activeColor = {
    [AppModule.BLENDER]: 'text-orange-500 hover:bg-orange-500/10',
    [AppModule.AI]: 'text-white hover:bg-white/10',
    [AppModule.VECTOR]: 'text-red-500 hover:bg-red-500/10',
    [AppModule.ANIMATION]: 'text-indigo-500 hover:bg-indigo-500/10',
  }[activeModule];

  return (
    <div className="w-14 bg-[#0a0a0a] border-r border-neutral-800 flex flex-col items-center py-4 gap-4 z-40">
      {getTools().map((tool) => (
        <button
          key={tool.id}
          className={`group relative w-10 h-10 flex items-center justify-center rounded-xl transition-all ${activeColor}`}
        >
          {tool.icon}
          <span className="absolute left-14 px-2 py-1 bg-neutral-800 text-white text-[9px] font-black uppercase rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50 shadow-xl border border-neutral-700 tracking-widest">
            {tool.label}
          </span>
        </button>
      ))}
      
      <div className="mt-auto mb-4 border-t border-neutral-800 pt-4 w-full flex flex-col items-center">
        <button className="w-10 h-10 flex items-center justify-center rounded-xl text-neutral-600 hover:text-white transition-colors">
          <Sparkles size={18} />
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
