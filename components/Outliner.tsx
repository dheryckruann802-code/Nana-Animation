
import React from 'react';
import { SceneObject } from '../types';
import { Eye, EyeOff, Box, Camera, Sun, PenTool, Search, ChevronDown } from 'lucide-react';

interface OutlinerProps {
  objects: SceneObject[];
  onToggleVisibility: (id: string) => void;
}

const Outliner: React.FC<OutlinerProps> = ({ objects, onToggleVisibility }) => {
  return (
    <div className="w-60 bg-[#0a0a0a] border-r border-neutral-800 flex flex-col z-30">
      <div className="p-3 border-b border-neutral-800 flex items-center justify-between">
        <h3 className="text-[10px] font-black uppercase tracking-widest text-neutral-500">Outliner</h3>
        <Search size={14} className="text-neutral-600" />
      </div>

      <div className="flex-1 overflow-y-auto py-2">
        <div className="px-3 mb-2 flex items-center gap-2 text-neutral-400">
           <ChevronDown size={14} />
           <span className="text-[10px] font-bold uppercase tracking-tighter">Scene Collection</span>
        </div>
        
        {objects.map(obj => (
          <div key={obj.id} className="group flex items-center justify-between px-6 py-1.5 hover:bg-indigo-500/10 cursor-pointer">
            <div className="flex items-center gap-3">
              {obj.type === 'mesh' && <Box size={14} className="text-indigo-400" />}
              {obj.type === 'camera' && <Camera size={14} className="text-green-400" />}
              {obj.type === 'light' && <Sun size={14} className="text-yellow-400" />}
              {obj.type === 'grease_pencil' && <PenTool size={14} className="text-pink-400" />}
              <span className="text-[11px] font-medium text-neutral-300 group-hover:text-white">{obj.name}</span>
            </div>
            <button 
              onClick={(e) => { e.stopPropagation(); onToggleVisibility(obj.id); }}
              className="text-neutral-600 hover:text-white transition-colors"
            >
              {obj.visible ? <Eye size={14} /> : <EyeOff size={14} />}
            </button>
          </div>
        ))}
      </div>

      <div className="p-4 border-t border-neutral-800 bg-neutral-900/20">
         <div className="text-[9px] font-mono text-neutral-600 uppercase">Scene Statistics</div>
         <div className="flex justify-between text-[9px] font-bold text-neutral-500 mt-1">
            <span>Vertices: 24</span>
            <span>Tris: 12</span>
         </div>
      </div>
    </div>
  );
};

export default Outliner;
