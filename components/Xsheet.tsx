
import React from 'react';
import { Type, Music, Layers } from 'lucide-react';

interface XsheetProps {
  currentFrame: number;
}

const Xsheet: React.FC<XsheetProps> = ({ currentFrame }) => {
  const frames = Array.from({ length: 120 }, (_, i) => i + 1);
  const columns = [
    { name: 'Layer_1', type: 'drawing', color: 'bg-blue-500' },
    { name: 'Layer_2', type: 'drawing', color: 'bg-green-500' },
    { name: 'Audio_Main', type: 'sound', color: 'bg-red-500' },
    { name: 'Notes', type: 'annotation', color: 'bg-yellow-500' }
  ];

  return (
    <div className="w-full h-full bg-[#0a0a0a] flex flex-col overflow-hidden">
      {/* Header da Grade */}
      <div className="flex h-10 border-b border-neutral-800 bg-neutral-900/50">
        <div className="w-16 border-r border-neutral-800 flex items-center justify-center text-[10px] font-bold text-neutral-500">FRAME</div>
        {columns.map(col => (
          <div key={col.name} className="flex-1 border-r border-neutral-800 flex items-center px-4 gap-2">
            <div className={`w-1.5 h-1.5 rounded-full ${col.color}`} />
            <span className="text-[10px] font-bold text-neutral-300 uppercase tracking-tighter">{col.name}</span>
            {col.type === 'sound' ? <Music size={12} className="text-neutral-500" /> : <Layers size={12} className="text-neutral-500" />}
          </div>
        ))}
      </div>

      {/* Corpo da Grade */}
      <div className="flex-1 overflow-y-auto scrollbar-hide">
        {frames.map(f => (
          <div key={f} className={`flex h-8 border-b border-neutral-900 transition-colors ${f === currentFrame ? 'bg-indigo-900/20' : 'hover:bg-neutral-900/40'}`}>
            <div className={`w-16 border-r border-neutral-800 flex items-center justify-center font-mono text-[10px] ${f % 5 === 0 ? 'text-indigo-400' : 'text-neutral-600'}`}>
              {f}
            </div>
            {columns.map(col => (
              <div key={col.name} className="flex-1 border-r border-neutral-900/50 px-2 flex items-center">
                {/* Exemplo de Desenhos Expostos */}
                {f < 10 && col.type === 'drawing' && (
                  <div className="w-full h-4 bg-neutral-800 rounded flex items-center px-2 text-[9px] font-bold text-neutral-400 border border-neutral-700">
                    DRAW_001
                  </div>
                )}
                {f >= 10 && f < 25 && col.type === 'drawing' && col.name === 'Layer_1' && (
                  <div className="w-full h-4 bg-indigo-900/40 rounded flex items-center px-2 text-[9px] font-bold text-indigo-300 border border-indigo-500/30">
                    HOLD_001
                  </div>
                )}
              </div>
            ))}
          </div>
        ))}
      </div>

      <div className="p-2 border-t border-neutral-800 bg-neutral-950 flex justify-between items-center px-4">
        <span className="text-[9px] text-neutral-600 font-bold uppercase tracking-widest">Toon Boom Harmony Logic: Exposure Based Sheet</span>
        <div className="flex gap-4">
           <button className="text-[9px] font-bold text-neutral-400 hover:text-white uppercase">Export CSV</button>
           <button className="text-[9px] font-bold text-indigo-400 hover:text-indigo-300 uppercase">Auto Lip-Sync</button>
        </div>
      </div>
    </div>
  );
};

export default Xsheet;
