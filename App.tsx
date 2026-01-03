
import React, { useState, useEffect } from 'react';
import Splash from './components/Splash';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import PropertyPanel from './components/PropertyPanel';
import Timeline from './components/Timeline';
import Workspace3D from './components/Workspace3D';
import Workspace2D from './components/Workspace2D';
import WorkspaceAI from './components/WorkspaceAI';
import NodeView from './components/NodeView';
import Xsheet from './components/Xsheet';
import Outliner from './components/Outliner';
import Pathfinder from './components/Pathfinder';
import LandingPage from './components/LandingPage';
import { AppModule, AppMode, Vector3, SceneObject } from './types';

const App: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState<'landing' | 'editor'>('landing');
  const [activeModule, setActiveModule] = useState<AppModule>(AppModule.ANIMATION);
  const [appMode, setAppMode] = useState<AppMode>(AppMode.PREMIUM);
  const [cubePosition, setCubePosition] = useState<Vector3>({ x: 0, y: 0, z: 0 });
  const [currentFrame, setCurrentFrame] = useState(1);

  const [sceneObjects] = useState<SceneObject[]>([
    { id: 'obj_1', name: 'Main_Cube', type: 'mesh', visible: true, transform: { position: {x:0,y:0,z:0}, rotation: {x:0,y:0,z:0}, scale: {x:1,y:1,z:1} }, modifiers: [] },
    { id: 'ai_1', name: 'Sora_Stream_01', type: 'ai_generation', visible: true, transform: { position: {x:0,y:0,z:0}, rotation: {x:0,y:0,z:0}, scale: {x:1,y:1,z:1} }, modifiers: [] }
  ]);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <Splash />;
  if (view === 'landing') return <LandingPage onLaunch={() => setView('editor')} />;

  const getModuleColor = () => {
    switch(activeModule) {
      case AppModule.BLENDER: return 'orange';
      case AppModule.AI: return 'white';
      case AppModule.VECTOR: return 'red';
      case AppModule.ANIMATION: return 'indigo';
      default: return 'indigo';
    }
  };

  return (
    <div className={`flex flex-col h-screen bg-[#080808] text-white select-none overflow-hidden theme-${getModuleColor()}`}>
      <Navbar 
        activeModule={activeModule} 
        setActiveModule={setActiveModule}
        appMode={appMode}
        setAppMode={setAppMode}
        setView={setView}
      />

      <div className="flex flex-1 overflow-hidden relative">
        <Sidebar activeModule={activeModule} />
        
        {activeModule === AppModule.BLENDER && (
          <div className="flex flex-col border-r border-neutral-800">
            <Outliner objects={sceneObjects} onToggleVisibility={() => {}} />
            <div className="mt-auto p-4 bg-orange-500/5 border-t border-neutral-800">
              <span className="text-[9px] font-black uppercase text-orange-500 tracking-widest">Nana Blender 3D</span>
            </div>
          </div>
        )}

        {activeModule === AppModule.AI && (
          <div className="flex flex-col border-r border-neutral-800">
            <Outliner objects={sceneObjects.filter(o => o.type === 'ai_generation')} onToggleVisibility={() => {}} />
            <div className="mt-auto p-4 bg-white/5 border-t border-neutral-800">
              <span className="text-[9px] font-black uppercase text-white tracking-widest">Nana AI Sora 2 Engine</span>
            </div>
          </div>
        )}

        {activeModule === AppModule.VECTOR && (
          <div className="flex flex-col border-r border-neutral-800">
            <Outliner objects={sceneObjects} onToggleVisibility={() => {}} />
            <Pathfinder />
            <div className="mt-auto p-4 bg-red-500/5 border-t border-neutral-800">
              <span className="text-[9px] font-black uppercase text-red-500 tracking-widest">Nana Vector Precision</span>
            </div>
          </div>
        )}

        <div className="flex-1 flex flex-col m-2 gap-2 overflow-hidden">
          <div className="flex-1 relative bg-[#050505] rounded-xl border border-neutral-800 shadow-2xl overflow-hidden">
            {/* Background Accent for Module Identity */}
            <div className={`absolute top-0 right-0 w-64 h-64 opacity-5 blur-3xl rounded-full -mr-32 -mt-32 transition-colors duration-500 ${
              activeModule === AppModule.BLENDER ? 'bg-orange-500' : 
              activeModule === AppModule.AI ? 'bg-white' : 
              activeModule === AppModule.VECTOR ? 'bg-red-500' : 'bg-indigo-500'
            }`} />

            {activeModule === AppModule.BLENDER && (
              <Workspace3D cubePos={cubePosition} onPosChange={setCubePosition} objects={sceneObjects} />
            )}

            {activeModule === AppModule.AI && (
              <WorkspaceAI />
            )}
            
            {activeModule === AppModule.VECTOR && (
              <Workspace2D precisionMode={true} />
            )}

            {activeModule === AppModule.ANIMATION && (
              <div className="w-full h-full flex flex-col">
                <div className="flex-1 relative">
                  <Workspace2D precisionMode={false} />
                  <div className="absolute bottom-4 right-4 bg-indigo-600/10 border border-indigo-500/20 px-3 py-1 rounded-full text-[9px] font-bold text-indigo-400 uppercase tracking-widest">
                    Nana Animation Core
                  </div>
                </div>
                <div className="h-1/3 border-t border-neutral-800">
                  <NodeView />
                </div>
              </div>
            )}
          </div>
        </div>

        <PropertyPanel 
          activeModule={activeModule}
          cubePosition={cubePosition} 
          setCubePosition={setCubePosition} 
        />
      </div>

      {(activeModule !== AppModule.VECTOR) && (
        <Timeline currentFrame={currentFrame} setCurrentFrame={setCurrentFrame} mode={appMode} module={activeModule} />
      )}

      <style>{`
        .theme-orange { --primary: #f97316; --primary-soft: rgba(249, 115, 22, 0.1); }
        .theme-white { --primary: #ffffff; --primary-soft: rgba(255, 255, 255, 0.1); }
        .theme-red { --primary: #ef4444; --primary-soft: rgba(239, 68, 68, 0.1); }
        .theme-indigo { --primary: #6366f1; --primary-soft: rgba(99, 102, 241, 0.1); }
        
        .bg-primary { background-color: var(--primary); }
        .text-primary { color: var(--primary); }
        .border-primary { border-color: var(--primary); }
      `}</style>
    </div>
  );
};

export default App;
