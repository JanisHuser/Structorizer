import React, { useState } from 'react';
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
  const [isDragging, setIsDragging] = useState(false);
  const [draggedElement, setDraggedElement] = useState<DiagramElement | null>(null);

  const handleDragStart = (e: React.DragEvent, element: DiagramElement) => {
    e.dataTransfer.setData('element', JSON.stringify(element));
    setDraggedElement(element);
    setIsDragging(true);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent, targetElementId?: string) => {
    e.preventDefault();
    setIsDragging(false);
    
    if (!draggedElement) return;
    
    // Call the parent drop handler if provided
    if (onDropElement) {
      onDropElement(draggedElement, targetElementId);
    } else {
      // Fallback: add to root level if no handler provided
      onElementsChange([...elements, draggedElement]);
    }
    
    setDraggedElement(null);
  };

  const handleNestedDrop = (targetElementId: string) => {
    if (!draggedElement || !onDropElement) return;
    
    // Call the parent drop handler with target element ID to indicate nesting
    onDropElement(draggedElement, targetElementId);
  };

  const renderElement = (element: DiagramElement, depth: number = 0) => {
    const isNested = depth > 0;
    
    return (
      <div 
        key={element.id}
        className={`diagram-element ${element.type} ${isNested ? 'nested' : ''}`}
        onDragOver={handleDragOver}
        onDrop={(e) => handleDrop(e, element.id)}
        draggable
        onDragStart={(e) => handleDragStart(e, element)}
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