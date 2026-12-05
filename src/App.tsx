import React, { useState } from 'react';
import { DiagramCanvas } from './components/DiagramCanvas';
import { ElementPalette } from './components/ElementPalette';
import CodeView from './components/CodeView';
import { SimulationPanel } from './components/SimulationPanel';
import { ProjectManager } from './components/ProjectManager';
import './App.css';
import { useTranslation } from 'react-i18next';
import { undoRedoService } from './services/undoRedoService';
import type { DiagramElement } from './types/index';
import { codeGenerationService } from './services/codeGenerationService';

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'diagram' | 'code' | 'simulation' | 'project'>('diagram');
  const { t, i18n } = useTranslation();
  const [diagramElements, setDiagramElements] = useState<DiagramElement[]>([]);
  
  // Function to generate code from the current diagram
  const handleGenerateCode = () => {
    // This will trigger the automatic generation in CodeView since it's watching diagramElements
    setActiveTab('code');
  };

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

  // Handle adding elements to the diagram
  const handleAddElement = (element: DiagramElement) => {
    setDiagramElements(prev => [...prev, element]);
  };

  // Handle dropping an element onto the canvas
  const handleDropElement = (element: DiagramElement, parentId?: string) => {
    if (!parentId) {
      // Drop on canvas - add to root level
      setDiagramElements(prev => [...prev, element]);
    } else {
      // Drop inside another element - need to find parent and add as child
      const updateElements = (elements: DiagramElement[]): DiagramElement[] => {
        return elements.map(el => {
          if (el.id === parentId) {
            // Found the parent element, add the new element as a child
            return {
              ...el,
              children: [...(el.children || []), element]
            };
          }
          // If this element has children, recursively check them
          if (el.children && el.children.length > 0) {
            return {
              ...el,
              children: updateElements(el.children)
            };
          }
          return el;
        });
      };
      
      setDiagramElements(prev => updateElements(prev));
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>{t('app.title')}</h1>
        <nav className="app-navigation">
          <button 
            className={activeTab === 'diagram' ? 'active' : ''} 
            onClick={() => setActiveTab('diagram')}
            title={t('app.diagram')}
          >
            📊 {t('app.diagram')}
          </button>
          <button 
            className={activeTab === 'code' ? 'active' : ''} 
            onClick={() => setActiveTab('code')}
            title={t('app.code')}
          >
            💻 {t('app.code')}
          </button>
          <button 
            className={activeTab === 'simulation' ? 'active' : ''} 
            onClick={() => setActiveTab('simulation')}
            title={t('app.simulation')}
          >
            ⚡ {t('app.simulation')}
          </button>
          <button 
            className={activeTab === 'project' ? 'active' : ''} 
            onClick={() => setActiveTab('project')}
            title={t('app.project')}
          >
            📁 {t('app.project')}
          </button>
          
          {/* Generate Code Button */}
          <button 
            onClick={handleGenerateCode}
            title={t('app.generateCode')}
          >
            💻 {t('app.generateCode')}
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
            <ElementPalette onElementDragStart={handleAddElement} />
            <DiagramCanvas 
              elements={diagramElements} 
              onElementsChange={setDiagramElements}
              onDropElement={handleDropElement}
            />
          </div>
        )}
        
        {activeTab === 'code' && (
          <CodeView diagramElements={diagramElements} />
        )}
        
        {activeTab === 'simulation' && (
          <SimulationPanel diagramElements={diagramElements} />
        )}
        
        {activeTab === 'project' && (
          <ProjectManager />
        )}
      </main>
    </div>
  );
};

export default App;