
import React from 'react';
import { Vector3, AppModule } from '../types';
import { Sliders, Plus, Eye, Target, Maximize, Palette, Layers, Box, Sparkles, Wand2, Zap } from 'lucide-react';
import PaletteManager from './PaletteManager';

interface PropertyPanelProps {
  activeModule: AppModule;
  cubePosition: Vector3;
  setCubePosition: (pos: Vector3) => void;
}

const PropertyPanel: React.FC<PropertyPanelProps> = ({ activeModule, cubePosition, setCubePosition }) => {
  const primaryColorClass = {
    [AppModule.BLENDER]: 'text-orange-500',
    [AppModule.AI]: 'text-white',
    [AppModule.VECTOR]: 'text-red-500',
    [AppModule.ANIMATION]: 'text-indigo-500',
  }[activeModule];

  return (
    <div className="w-72 bg-[#0a0a0a] border-l border-neutral-800 flex flex-col p-4 z-40 overflow-y-auto scrollbar-hide">
      <div className="flex items-center gap-2 mb-6 border-b border-neutral-800 pb-4">
        <Sliders size={16} className={primaryColorClass} />
        <h2 className="font-bold text-[10px] tracking-widest text-white uppercase">
          {activeModule === AppModule.BLENDER && '3D Rendering Settings'}
          {activeModule === AppModule.AI && 'Sora 2 Neural Controls'}
          {activeModule === AppModule.VECTOR && 'Vector Appearance'}
          {activeModule === AppModule.ANIMATION && 'Animation Properties'}
        </h2>
      </div>

      {activeModule === AppModule.AI && (
        <section className="mb-8 space-y-6">
          <div className="space-y-3">
            <label className="text-[9px] font-black text-neutral-500 uppercase tracking-widest">Video Prompt Engine</label>
            <textarea 
              className="w-full h-32 bg-neutral-900 border border-neutral-800 rounded-xl p-3 text-[11px] text-white/80 outline-none focus:border-white/20 transition-all placeholder:text-neutral-700"
              placeholder="Ex: A cinematic shot of a neon city with realistic water physics..."
            />
          </div>

          <div className="p-3 bg-white/5 border border-white/10 rounded-xl">
            <h3 className="text-[9px] font-black text-white uppercase mb-4 flex items-center gap-2">
              <Zap size={10} /> Latent Space Tuning
            </h3>
            <div className="space-y-4">
              {['Chaos', 'Fidelity', 'Lighting', 'Dynamics'].map(label => (
                <div key={label} className="space-y-1">
                  <div className="flex justify-between text-[8px] font-bold text-neutral-400 uppercase">
                    <span>{label}</span>
                    <span className="text-white">75%</span>
                  </div>
                  <input type="range" className="w-full accent-white" />
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2">
             <div className="flex items-center gap-2 p-2 bg-neutral-900/50 border border-neutral-800 rounded-lg cursor-pointer hover:bg-neutral-800 transition-all">
                <Wand2 size={14} className="text-white/40" />
                <span className="text-[9px] font-bold text-neutral-400 uppercase">Style Transfer: Unreal 5</span>
             </div>
             <div className="flex items-center gap-2 p-2 bg-neutral-900/50 border border-neutral-800 rounded-lg cursor-pointer hover:bg-neutral-800 transition-all">
                <Layers size={14} className="text-white/40" />
                <span className="text-[9px] font-bold text-neutral-400 uppercase">Alpha Mask Export</span>
             </div>
          </div>
        </section>
      )}

      {activeModule === AppModule.BLENDER && (
        <section className="mb-8 space-y-4">
          <div className="p-3 bg-orange-500/5 border border-orange-500/10 rounded-xl">
            <h3 className="text-[9px] font-black text-orange-400 uppercase mb-3">Material Node</h3>
            <div className="flex items-center gap-2">
               <div className="w-8 h-8 rounded-full bg-orange-500 shadow-lg shadow-orange-900/40" />
               <span className="text-xs font-bold text-neutral-300">PBR_Standard_01</span>
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-[9px] font-bold text-neutral-500 uppercase">Roughness</label>
            <input type="range" className="w-full accent-orange-500" />
          </div>
        </section>
      )}

      {activeModule === AppModule.VECTOR && (
        <section className="mb-8 space-y-3">
          <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-3">
            <div className="flex justify-between items-center mb-2">
               <span className="text-[10px] font-bold text-red-400 uppercase">Fill Color</span>
               <Eye size={12} className="text-neutral-600" />
            </div>
            <div className="flex gap-2">
              {['#ef4444', '#f87171', '#991b1b'].map(c => (
                <div key={c} className="w-6 h-6 rounded border border-neutral-700" style={{background: c}} />
              ))}
            </div>
          </div>
          <div className="p-2 border border-neutral-800 rounded-lg text-center text-[9px] font-bold text-neutral-500 uppercase cursor-pointer hover:bg-neutral-800">
            Add Stroke Layer
          </div>
        </section>
      )}

      {activeModule !== AppModule.AI && (
        <section className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Target size={14} className="text-neutral-500" />
            <h3 className="text-[10px] font-black text-neutral-400 uppercase tracking-widest">Transform</h3>
          </div>
          <div className="space-y-3">
            {(['x', 'y', 'z'] as const).map(axis => (
              <div key={axis} className="flex items-center gap-3">
                <span className="text-[9px] font-black text-neutral-600 uppercase w-3">{axis}</span>
                <input
                  type="number"
                  value={cubePosition[axis]}
                  onChange={(e) => setCubePosition({...cubePosition, [axis]: parseFloat(e.target.value) || 0})}
                  className="bg-neutral-900 border border-neutral-800 flex-1 text-[11px] font-mono text-primary px-3 py-1.5 outline-none rounded-lg"
                />
              </div>
            ))}
          </div>
        </section>
      )}

      <PaletteManager />
    </div>
  );
};

export default PropertyPanel;
