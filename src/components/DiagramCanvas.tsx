import React, { useState, useRef, useEffect } from 'react';
import type { DiagramElement } from '../types';
import './DiagramCanvas.css';

interface DiagramCanvasProps {
  elements?: DiagramElement[];
  onElementsChange?: (elements: DiagramElement[]) => void;
}

export const DiagramCanvas: React.FC<DiagramCanvasProps> = ({ 
  elements = [], 
  onElementsChange 
}) => {
  const [diagramElements, setDiagramElements] = useState<DiagramElement[]>(elements);
  const canvasRef = useRef<HTMLDivElement>(null);

  // Handle drag start from palette
  const handleDragStart = (e: React.DragEvent, elementType: string) => {
    e.dataTransfer.setData('elementType', elementType);
  };

  // Handle drop on canvas
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const elementType = e.dataTransfer.getData('elementType');
    
    if (!elementType || !canvasRef.current) return;

    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const newElement: DiagramElement = {
      id: `element-${Date.now()}`,
      type: elementType,
      content: `New ${elementType}`,
      children: []
    };

    setDiagramElements(prev => [...prev, newElement]);
    
    if (onElementsChange) {
      onElementsChange([...diagramElements, newElement]);
    }
  };

  // Handle drag over
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  // Handle element click to select
  const handleElementClick = (id: string) => {
    console.log(`Selected element: ${id}`);
  };

  // Handle dropping an element inside another element (nesting)
  const handleNestedDrop = (e: React.DragEvent, targetElementId: string) => {
    e.preventDefault();
    const elementType = e.dataTransfer.getData('elementType');
    
    if (!elementType || !canvasRef.current) return;

    // Find the target element and add new element as child
    const updatedElements = diagramElements.map(element => {
      if (element.id === targetElementId) {
        const newChild: DiagramElement = {
          id: `child-${Date.now()}`,
          type: elementType,
          content: `New ${elementType}`,
          children: []
        };
        return {
          ...element,
          children: [...(element.children || []), newChild]
        };
      }
      return element;
    });

    setDiagramElements(updatedElements);
    
    if (onElementsChange) {
      onElementsChange(updatedElements);
    }
  };

  // Handle drag over for nested elements
  const handleNestedDragOver = (e: React.DragEvent) => {
    e.preventDefault();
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
        <p>Drag elements from the palette to create your diagram</p>
      </div>
      
      {diagramElements.length === 0 ? (
        <div className="empty-canvas">
          <p>Drop elements here to start building your diagram</p>
        </div>
      ) : (
        <div className="diagram-elements">
          {diagramElements.map(element => (
            <div 
              key={element.id}
              className={`element-${element.type}`}
              onClick={() => handleElementClick(element.id)}
              onDrop={(e) => handleNestedDrop(e, element.id)}
              onDragOver={handleNestedDragOver}
              draggable={false}
            >
              <strong>{element.type}</strong>: {element.content}
              {element.children && element.children.length > 0 && (
                <div className="children-container">
                  {element.children.map(child => (
                    <div 
                      key={child.id} 
                      className={`element-${child.type}`}
                      onClick={() => handleElementClick(child.id)}
                      onDrop={(e) => handleNestedDrop(e, child.id)}
                      onDragOver={handleNestedDragOver}
                      draggable={false}
                    >
                      <strong>{child.type}</strong>: {child.content}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default DiagramCanvas;