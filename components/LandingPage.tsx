
import React from 'react';
import { 
  ArrowRight, 
  Zap, 
  Layers, 
  Share2, 
  Cpu, 
  Github, 
  ShieldCheck, 
  Sparkles,
  Palette
} from 'lucide-react';

interface LandingPageProps {
  onLaunch: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onLaunch }) => {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white selection:bg-indigo-500 selection:text-white">
      {/* Header Fixo */}
      <nav className="fixed top-0 w-full z-50 bg-[#0a0a0a]/80 backdrop-blur-xl border-b border-neutral-800 h-16 flex items-center justify-between px-8">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-600 text-white flex items-center justify-center rounded font-black shadow-lg">N</div>
          <span className="font-bold tracking-tighter text-xl">Nana Harmony</span>
        </div>
        <div className="hidden md:flex gap-8 text-sm font-medium text-neutral-400">
          <a href="#features" className="hover:text-white transition-colors">Funcionalidades</a>
          <a href="#tech" className="hover:text-white transition-colors">Tecnologia</a>
          <a href="#community" className="hover:text-white transition-colors">Comunidade</a>
        </div>
        <button 
          onClick={onLaunch}
          className="bg-white text-black px-5 py-2 rounded-full text-sm font-bold hover:bg-neutral-200 transition-all flex items-center gap-2"
        >
          Lançar App <ArrowRight size={16} />
        </button>
      </nav>

      {/* Hero Section */}
      <header className="pt-40 pb-20 px-6 max-w-7xl mx-auto text-center relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-indigo-600/10 blur-[120px] -z-10 rounded-full"></div>
        
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-900 border border-neutral-800 text-xs font-bold text-indigo-400 mb-8 animate-bounce">
          <Sparkles size={12} /> Versão 1.0 Open Harmony já disponível
        </div>
        
        <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-6 bg-gradient-to-b from-white to-neutral-500 bg-clip-text text-transparent">
          Animação de Nível Cinema,<br />No Seu Navegador.
        </h1>
        
        <p className="text-neutral-400 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed mb-12">
          A potência do rigging por nós, deformadores avançados e composição 2D profissional. 
          Sem instalações, sem assinaturas caras. Totalmente grátis.
        </p>

        <div className="flex flex-col md:flex-row items-center justify-center gap-4">
          <button 
            onClick={onLaunch}
            className="w-full md:w-auto bg-indigo-600 text-white px-8 py-4 rounded-2xl text-lg font-bold hover:bg-indigo-500 hover:scale-105 transition-all shadow-2xl shadow-indigo-600/20"
          >
            Começar a Animar Agora
          </button>
          <button className="w-full md:w-auto bg-neutral-900 border border-neutral-800 text-white px-8 py-4 rounded-2xl text-lg font-bold hover:bg-neutral-800 transition-all">
            Ver Demo Técnica
          </button>
        </div>

        {/* Mockup Preview */}
        <div className="mt-24 relative max-w-5xl mx-auto group">
          <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-cyan-500 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
          <div className="relative bg-[#0d0d0d] rounded-2xl border border-neutral-800 overflow-hidden shadow-2xl">
            <div className="h-6 bg-neutral-900 border-b border-neutral-800 flex items-center px-3 gap-1.5">
              <div className="w-2 h-2 rounded-full bg-red-500/50"></div>
              <div className="w-2 h-2 rounded-full bg-yellow-500/50"></div>
              <div className="w-2 h-2 rounded-full bg-green-500/50"></div>
            </div>
            <img 
              src="https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?q=80&w=2070&auto=format&fit=crop" 
              alt="Editor Preview" 
              className="w-full h-[500px] object-cover opacity-50 grayscale group-hover:grayscale-0 group-hover:opacity-80 transition-all duration-700"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="p-8 bg-black/60 backdrop-blur-xl border border-neutral-800 rounded-3xl text-center">
                 <Zap className="mx-auto mb-4 text-indigo-500" size={48} />
                 <h3 className="text-2xl font-bold mb-2">Interface Real-Time</h3>
                 <p className="text-neutral-400 text-sm">Engine híbrida WebGL 2.0</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Grid de Funcionalidades */}
      <section id="features" className="py-24 px-6 bg-[#080808] border-y border-neutral-900">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-3xl bg-neutral-900/40 border border-neutral-800 hover:border-indigo-500/50 transition-all">
              <div className="w-12 h-12 bg-indigo-500/10 rounded-xl flex items-center justify-center text-indigo-500 mb-6">
                <Palette size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3">Desenho Vetorial Essentials</h3>
              <p className="text-neutral-400 text-sm leading-relaxed">
                Motor vetorial com suavização inteligente e paletas de cores dinâmicas que atualizam todos os quadros instantaneamente.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-neutral-900/40 border border-neutral-800 hover:border-cyan-500/50 transition-all">
              <div className="w-12 h-12 bg-cyan-500/10 rounded-xl flex items-center justify-center text-cyan-500 mb-6">
                <Layers size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3">Rigging Advanced</h3>
              <p className="text-neutral-400 text-sm leading-relaxed">
                Deformadores de envelope, ossos e hierarquia de pegs para cut-out que flui como animação tradicional.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-neutral-900/40 border border-neutral-800 hover:border-purple-500/50 transition-all">
              <div className="w-12 h-12 bg-purple-500/10 rounded-xl flex items-center justify-center text-purple-500 mb-6">
                <Share2 size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3">Composição Premium</h3>
              <p className="text-neutral-400 text-sm leading-relaxed">
                Fluxo de trabalho baseado em Nós (Nodes), efeitos de partículas e profundidade de câmera Z-axis integrada.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Seção Técnica */}
      <section id="tech" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center gap-16">
          <div className="flex-1">
            <div className="text-indigo-500 font-bold mb-4 uppercase tracking-widest text-sm flex items-center gap-2">
              <Cpu size={18} /> Powered by WebGPU
            </div>
            <h2 className="text-4xl font-black mb-6 leading-tight">
              Desempenho de Desktop,<br />Liberdade de Browser.
            </h2>
            <p className="text-neutral-400 text-lg leading-relaxed mb-8">
              Esqueça o lag. Nossa engine utiliza 100% da sua placa de vídeo diretamente no Chrome ou Firefox, 
              entregando renderização em tempo real mesmo em cenas 4K complexas.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-2 text-sm font-bold text-neutral-300">
                <ShieldCheck className="text-green-500" size={16} /> Latência Zero
              </div>
              <div className="flex items-center gap-2 text-sm font-bold text-neutral-300">
                <ShieldCheck className="text-green-500" size={16} /> Render 4K
              </div>
            </div>
          </div>
          <div className="flex-1 w-full aspect-square bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-3xl border border-neutral-800 flex items-center justify-center">
             <div className="text-center">
               <div className="text-6xl font-black text-indigo-500 mb-2">24 FPS</div>
               <div className="text-neutral-500 font-bold uppercase tracking-widest">Estável em WebGL</div>
             </div>
          </div>
        </div>
      </section>

      {/* Footer / Community */}
      <footer id="community" className="py-20 px-6 bg-neutral-900/20 border-t border-neutral-900">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-8 italic">"Democratizando a Indústria da Animação."</h2>
          <div className="flex flex-wrap justify-center gap-6 mb-12">
            <div className="px-6 py-3 rounded-full bg-neutral-900 border border-neutral-800 flex items-center gap-2 text-sm font-bold">
               <Github size={18} /> Contribuir no GitHub
            </div>
            <div className="px-6 py-3 rounded-full bg-neutral-900 border border-neutral-800 flex items-center gap-2 text-sm font-bold uppercase tracking-tighter">
               WebGL 2.0
            </div>
            <div className="px-6 py-3 rounded-full bg-neutral-900 border border-neutral-800 flex items-center gap-2 text-sm font-bold uppercase tracking-tighter text-orange-500">
               Rust + WASM
            </div>
          </div>
          <p className="text-neutral-600 text-sm">
            © 2025 Nana Animation Studio. Aberto para todos. Criado para artistas.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
