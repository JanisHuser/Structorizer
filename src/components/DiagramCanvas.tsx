import React, { useState, useRef } from 'react';
import './DiagramCanvas.css';
import { ExportService } from '../services/exportService';

/**
 * Renders the diagram area with drag-and-drop functionality
 */
export const DiagramCanvas: React.FC = () => {
  const [elements, setElements] = useState<any[]>([]);
  const canvasRef = useRef<HTMLDivElement>(null);

  // Handle drop event for elements
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const elementType = e.dataTransfer.getData('elementType');
    if (elementType) {
      const newElement = {
        id: `element-${Date.now()}`,
        type: elementType,
        content: `New ${elementType} element`,
        children: []
      };
      setElements([...elements, newElement]);
    }
  };

  // Handle drag over event
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleExport = async () => {
    if (canvasRef.current) {
      try {
        await ExportService.exportDiagramAsPNG(canvasRef.current, 'diagram.png');
      } catch (error) {
        console.error('Export failed:', error);
        // In a real app, we might want to show an error message to the user
        alert('Failed to export diagram. Please try again.');
      }
    }
  };

  return (
    <div 
      ref={canvasRef}
      className="diagram-canvas"
      onDrop={handleDrop}
      onDragOver={handleDragOver}
    >
      <div className="canvas-header">
        <h2>Diagram Canvas</h2>
        <button 
          className="export-button"
          onClick={handleExport}
          title="Export as PNG"
        >
          Export PNG
        </button>
      </div>
      <p>Drag elements from the palette to create your diagram</p>
      {elements.length === 0 ? (
        <div className="empty-canvas">
          <p>Canvas is empty. Start by dragging elements from the palette.</p>
        </div>
      ) : (
        <div className="diagram-elements">
          {elements.map(element => (
            <div key={element.id} className={`element-${element.type}`}>
              <strong>{element.type}</strong>: {element.content}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};