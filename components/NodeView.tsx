
import React, { useState } from 'react';
import { NodeData } from '../types';
import { Zap, Layers, Box, Share2, Anchor, GitBranch } from 'lucide-react';

const NodeView: React.FC = () => {
  const [nodes, setNodes] = useState<NodeData[]>([
    { id: 'peg1', type: 'peg', position: { x: 50, y: 10 }, inputs: [], output: 'n1', params: { name: 'Master_Peg' } },
    { id: 'n1', type: 'drawing', position: { x: 50, y: 100 }, inputs: ['peg1'], output: 'n3', params: { name: 'Character_Art' } },
    { id: 'n2', type: 'effect', position: { x: 250, y: 50 }, inputs: [], output: 'n3', params: { name: 'Shadow_Effect' } },
    { id: 'n3', type: 'composite', position: { x: 450, y: 80 }, inputs: ['n1', 'n2'], output: 'display', params: { name: 'Render_Final' } },
  ]);

  return (
    <div className="w-full h-full bg-[#111] relative overflow-hidden flex items-center justify-center">
      {/* Grid Pattern Background */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '32px 32px' }}></div>
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none" style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '128px 128px' }}></div>
      
      <div className="relative w-full h-full p-20 flex gap-20 items-start">
        {nodes.map(node => (
          <div 
            key={node.id}
            style={{ left: node.position.x, top: node.position.y }}
            className={`absolute w-44 bg-[#1a1a1a] border-2 rounded-xl shadow-2xl p-4 cursor-grab active:cursor-grabbing hover:scale-105 transition-all
              ${node.type === 'peg' ? 'border-green-500/50 shadow-green-900/10' : 
                node.type === 'effect' ? 'border-yellow-500/50 shadow-yellow-900/10' : 
                node.type === 'composite' ? 'border-indigo-500/50 shadow-indigo-900/10' : 
                'border-blue-500/50 shadow-blue-900/10'}`}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className={`p-1.5 rounded-lg ${
                node.type === 'peg' ? 'bg-green-500/10 text-green-400' : 
                node.type === 'effect' ? 'bg-yellow-500/10 text-yellow-400' : 
                node.type === 'composite' ? 'bg-indigo-500/10 text-indigo-400' : 
                'bg-blue-500/10 text-blue-400'
              }`}>
                {node.type === 'peg' && <Anchor size={16} />}
                {node.type === 'drawing' && <Layers size={16} />}
                {node.type === 'effect' && <Zap size={16} />}
                {node.type === 'composite' && <Share2 size={16} />}
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] font-black uppercase tracking-widest text-white">{node.params.name}</span>
                <span className="text-[8px] font-bold text-neutral-500 uppercase">{node.type} node</span>
              </div>
            </div>
            
            <div className="flex justify-between items-center -mb-2">
              <div className="flex gap-1.5 -ml-6">
                 {node.inputs.length > 0 ? (
                   node.inputs.map(i => <div key={i} className="w-2.5 h-2.5 bg-neutral-600 rounded-full border border-black" />)
                 ) : (
                   <div className="w-2.5 h-2.5 bg-transparent" />
                 )}
              </div>
              <div className="w-3 h-3 bg-indigo-500 rounded-full -mr-6 border-2 border-black" />
            </div>
          </div>
        ))}

        {/* Dynamic Connection Lines (Bézier Simulation) */}
        <svg className="absolute inset-0 pointer-events-none w-full h-full">
           <defs>
              <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" style={{ stopColor: '#4ade80', stopOpacity: 0.5 }} />
                <stop offset="100%" style={{ stopColor: '#6366f1', stopOpacity: 0.5 }} />
              </linearGradient>
           </defs>
           <path d="M 120 60 C 140 60, 100 120, 120 120" stroke="url(#grad1)" strokeWidth="2.5" fill="none" strokeDasharray="5,5" />
           <path d="M 230 145 C 330 145, 330 120, 450 120" stroke="#444" strokeWidth="2" fill="none" />
           <path d="M 420 90 C 430 90, 440 100, 450 110" stroke="#444" strokeWidth="2" fill="none" />
        </svg>
      </div>

      <div className="absolute top-4 right-4 flex items-center gap-4">
        <button className="bg-neutral-900/80 backdrop-blur-md px-4 py-1.5 rounded-full text-[10px] font-bold border border-neutral-700 hover:bg-neutral-800 transition-colors">
          Add Node (Ctrl+Enter)
        </button>
        <div className="px-3 py-1 bg-indigo-500/10 rounded-full text-[9px] text-indigo-400 font-black tracking-widest border border-indigo-500/20 uppercase">
          Compositor Engine: Premium
        </div>
      </div>
    </div>
  );
};

export default NodeView;
