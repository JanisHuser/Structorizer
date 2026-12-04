import React from 'react'
import './App.css'
import { DiagramCanvas } from './components/DiagramCanvas'
import { ElementPalette } from './components/ElementPalette'
import { CodeView } from './components/CodeView'
import { SimulationPanel } from './components/SimulationPanel'
import { ProjectManager } from './components/ProjectManager'

function App() {
  return (
    <div className="app">
      <h1>Structorizer - NSS Diagram Editor</h1>
      <p>React/Vite version of Structorizer</p>
      
      <div className="main-container">
        <ElementPalette />
        <DiagramCanvas />
        <CodeView />
        <SimulationPanel />
        <ProjectManager />
      </div>
    </div>
  )
}

export default App
