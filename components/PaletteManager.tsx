
import React from 'react';
import { ColorSwatch } from '../types';
import { Plus, Trash2 } from 'lucide-react';

const PaletteManager: React.FC = () => {
  const swatches: ColorSwatch[] = [
    { id: 'c1', name: 'Skin', hex: '#ffdbac' },
    { id: 'c2', name: 'Outline', hex: '#111111' },
    { id: 'c3', name: 'Cloth', hex: '#6366f1' },
  ];

  return (
    <div className="bg-neutral-900/50 p-4 rounded-xl border border-neutral-800">
      <div className="flex items-center justify-between mb-4">
        <h4 className="text-[10px] font-bold text-neutral-500 uppercase">Paleta Harmony</h4>
        <button className="text-neutral-500 hover:text-white"><Plus size={14} /></button>
      </div>
      <div className="space-y-2">
        {swatches.map(swatch => (
          <div key={swatch.id} className="flex items-center gap-3 group">
            <div 
              className="w-6 h-6 rounded border border-neutral-700 cursor-pointer" 
              style={{ backgroundColor: swatch.hex }}
            />
            <span className="text-xs text-neutral-300 flex-1">{swatch.name}</span>
            <button className="opacity-0 group-hover:opacity-100 text-neutral-600 hover:text-red-500"><Trash2 size={12} /></button>
          </div>
        ))}
      </div>
      <p className="mt-4 text-[9px] text-neutral-600 leading-tight italic">
        *Cores vinculadas: Alterar o HEX aqui atualiza todos os frames.
      </p>
    </div>
  );
};

export default PaletteManager;
