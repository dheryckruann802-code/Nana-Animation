
import React, { useState } from 'react';
import { ChevronRight, X } from 'lucide-react';

interface TourProps {
  onClose: () => void;
}

const Tour: React.FC<TourProps> = ({ onClose }) => {
  const [step, setStep] = useState(0);

  const steps = [
    {
      title: "Bem-vindo ao Nana!",
      description: "Este é o seu novo estúdio de animação híbrida. Vamos dar uma olhada rápida?",
      target: "root"
    },
    {
      title: "Workspace 3D",
      description: "Aqui você manipula objetos no espaço tridimensional. Arraste com o mouse para rotacionar a visão.",
      target: "editor-viewport"
    },
    {
      title: "Ferramentas Rápidas",
      description: "Use o pincel para desenhar vetores diretamente sobre a cena 3D. Seus traços são suavizados automaticamente.",
      target: "tool-draw"
    },
    {
      title: "Linha do Tempo",
      description: "Controle os frames da sua animação aqui embaixo. Arraste a agulha vermelha para navegar no tempo.",
      target: "timeline-bar"
    }
  ];

  const currentStep = steps[step];

  return (
    <div className="fixed inset-0 z-[100] bg-black/40 backdrop-blur-sm flex items-center justify-center p-6">
      <div className="bg-neutral-900 border border-neutral-700 w-full max-w-sm rounded-2xl shadow-2xl p-8 relative overflow-hidden">
        {/* Progress dots */}
        <div className="flex gap-1 mb-6">
          {steps.map((_, i) => (
            <div 
              key={i} 
              className={`h-1 flex-1 rounded-full transition-all ${i <= step ? 'bg-indigo-500' : 'bg-neutral-800'}`}
            />
          ))}
        </div>

        <h3 className="text-xl font-bold mb-3">{currentStep.title}</h3>
        <p className="text-neutral-400 text-sm leading-relaxed mb-8">
          {currentStep.description}
        </p>

        <div className="flex items-center justify-between">
          <button 
            onClick={onClose}
            className="text-xs font-bold text-neutral-500 hover:text-white"
          >
            Pular Tour
          </button>
          
          <button 
            onClick={() => {
              if (step < steps.length - 1) {
                setStep(step + 1);
              } else {
                onClose();
              }
            }}
            className="flex items-center gap-2 bg-white text-black px-6 py-2.5 rounded-xl text-sm font-bold hover:bg-neutral-200 transition-all shadow-xl"
          >
            {step === steps.length - 1 ? "Finalizar" : "Próximo"}
            <ChevronRight size={16} />
          </button>
        </div>

        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-neutral-600 hover:text-white transition-colors"
        >
          <X size={20} />
        </button>

        {/* Decorative element */}
        <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-indigo-500/10 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
};

export default Tour;
