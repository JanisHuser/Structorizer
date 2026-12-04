import React, { useState } from 'react';
import { DiagramCanvas } from './components/DiagramCanvas';
import { ElementPalette } from './components/ElementPalette';
import { CodeView } from './components/CodeView';
import { SimulationPanel } from './components/SimulationPanel';
import { ProjectManager } from './components/ProjectManager';
import './App.css';

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'diagram' | 'code' | 'simulation' | 'project'>('diagram');

  return (
    <div className="app">
      <header className="app-header">
        <h1>Structorizer - NSS Diagram Editor</h1>
        <nav className="app-navigation">
          <button 
            className={activeTab === 'diagram' ? 'active' : ''} 
            onClick={() => setActiveTab('diagram')}
          >
            Diagram
          </button>
          <button 
            className={activeTab === 'code' ? 'active' : ''} 
            onClick={() => setActiveTab('code')}
          >
            Code
          </button>
          <button 
            className={activeTab === 'simulation' ? 'active' : ''} 
            onClick={() => setActiveTab('simulation')}
          >
            Simulation
          </button>
          <button 
            className={activeTab === 'project' ? 'active' : ''} 
            onClick={() => setActiveTab('project')}
          >
            Projects
          </button>
        </nav>
      </header>

      <main className="app-main">
        {activeTab === 'diagram' && (
          <div className="app-content">
            <ElementPalette />
            <DiagramCanvas />
          </div>
        )}
        
        {activeTab === 'code' && (
          <CodeView />
        )}
        
        {activeTab === 'simulation' && (
          <SimulationPanel />
        )}
        
        {activeTab === 'project' && (
          <ProjectManager />
        )}
      </main>
    </div>
  );
};

export default App;