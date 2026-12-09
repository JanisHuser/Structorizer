import React from 'react';
import './DiagramCanvas.css';
import { DiagramElement } from '../types';

interface DiagramCanvasProps {
  elements: DiagramElement[];
  onElementsChange: (elements: DiagramElement[]) => void;
  onDropElement?: (element: DiagramElement, parentId?: string) => void;
}

export const DiagramCanvas: React.FC<DiagramCanvasProps> = ({ 
  elements, 
  onElementsChange,
  onDropElement
}) => {
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  // Palette items carry their type in dataTransfer; each drop creates a new element.
  const handleDrop = (e: React.DragEvent, targetElementId?: string) => {
    e.preventDefault();
    // Stop nested drops from bubbling up to the parent and the canvas.
    e.stopPropagation();

    const elementType = e.dataTransfer.getData('elementType');
    if (!elementType) return;

    const newElement: DiagramElement = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
      type: elementType,
      content: '',
      children: [],
    };

    if (onDropElement) {
      onDropElement(newElement, targetElementId);
    } else {
      onElementsChange([...elements, newElement]);
    }
  };

  const renderElement = (element: DiagramElement, depth: number = 0) => {
    const isNested = depth > 0;
    
    return (
      <div 
        key={element.id}
        className={`diagram-element ${element.type} ${isNested ? 'nested' : ''}`}
        onDragOver={handleDragOver}
        onDrop={(e) => handleDrop(e, element.id)}
      >
        <div className="element-content">
          {element.content || element.type}
        </div>
        
        {/* Render children if they exist */}
        {element.children && element.children.length > 0 && (
          <div className="children-container">
            {element.children.map(child => renderElement(child, depth + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div 
      className="diagram-canvas"
      onDragOver={handleDragOver}
      onDrop={(e) => handleDrop(e)}
    >
      {elements.length > 0 ? (
        elements.map(element => renderElement(element, 0))
      ) : (
        <div className="empty-canvas">
          <p>Drag elements from the palette to start creating your diagram</p>
        </div>
      )}
    </div>
  );
};