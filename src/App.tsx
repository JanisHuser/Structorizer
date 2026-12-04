import React, { useState } from 'react';
import { DiagramCanvas } from './components/DiagramCanvas';
import { ElementPalette } from './components/ElementPalette';
import { CodeView } from './components/CodeView';
import { SimulationPanel } from './components/SimulationPanel';
import { ProjectManager } from './components/ProjectManager';
import './App.css';
import { useTranslation } from 'react-i18next';
import { undoRedoService } from './services/undoRedoService';

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'diagram' | 'code' | 'simulation' | 'project'>('diagram');
  const { t, i18n } = useTranslation();

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
    // Save language preference to localStorage
    localStorage.setItem('language', lng);
  };

  // Load saved language preference on startup
  React.useEffect(() => {
    const savedLanguage = localStorage.getItem('language');
    if (savedLanguage && ['en', 'de', 'fr', 'it'].includes(savedLanguage)) {
      i18n.changeLanguage(savedLanguage);
    }
  }, [i18n]);

  return (
    <div className="app">
      <header className="app-header">
        <h1>{t('app.title')}</h1>
        <nav className="app-navigation">
          <button 
            className={activeTab === 'diagram' ? 'active' : ''} 
            onClick={() => setActiveTab('diagram')}
          >
            {t('app.diagram')}
          </button>
          <button 
            className={activeTab === 'code' ? 'active' : ''} 
            onClick={() => setActiveTab('code')}
          >
            {t('app.code')}
          </button>
          <button 
            className={activeTab === 'simulation' ? 'active' : ''} 
            onClick={() => setActiveTab('simulation')}
          >
            {t('app.simulation')}
          </button>
          <button 
            className={activeTab === 'project' ? 'active' : ''} 
            onClick={() => setActiveTab('project')}
          >
            {t('app.projects')}
          </button>
          
          {/* Undo/Redo Controls */}
          <div className="undo-redo-controls">
            <button 
              disabled={!undoRedoService.canUndo()}
              onClick={() => undoRedoService.undo()}
              title={t('app.undo')}
            >
              ↶ {t('app.undo')}
            </button>
            <button 
              disabled={!undoRedoService.canRedo()}
              onClick={() => undoRedoService.redo()}
              title={t('app.redo')}
            >
              ↷ {t('app.redo')}
            </button>
          </div>
          
          {/* Language Selector */}
          <div className="language-selector">
            <select 
              value={i18n.language}
              onChange={(e) => changeLanguage(e.target.value)}
              title={t('app.language')}
            >
              <option value="en">English</option>
              <option value="de">Deutsch</option>
              <option value="fr">Français</option>
              <option value="it">Italiano</option>
            </select>
          </div>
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