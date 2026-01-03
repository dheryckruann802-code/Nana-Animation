
import React from 'react';
import { Square, Copy, Combine, BoxSelect, Scissors } from 'lucide-react';

const Pathfinder: React.FC = () => {
  const operations = [
    { icon: <Combine size={14} />, label: 'Unite', id: 'unite' },
    { icon: <Scissors size={14} />, label: 'Minus Front', id: 'minus' },
    { icon: <BoxSelect size={14} />, label: 'Intersect', id: 'intersect' },
    { icon: <Copy size={14} />, label: 'Exclude', id: 'exclude' },
  ];

  return (
    <div className="p-3 bg-[#0a0a0a] border-t border-neutral-800">
      <h4 className="text-[9px] font-black uppercase text-neutral-600 mb-3 tracking-widest">Pathfinder</h4>
      <div className="grid grid-cols-4 gap-1">
        {operations.map(op => (
          <button 
            key={op.id}
            title={op.label}
            className="p-2 bg-neutral-900 border border-neutral-800 rounded hover:bg-indigo-600 hover:text-white transition-all text-neutral-500"
          >
            {op.icon}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Pathfinder;
