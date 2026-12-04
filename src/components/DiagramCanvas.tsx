import React, { useState } from 'react';

/**
 * Renders the diagram area with drag-and-drop functionality
 */
export const DiagramCanvas: React.FC = () => {
  const [elements, setElements] = useState<any[]>([]);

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

  return (
    <div 
      className="diagram-canvas"
      onDrop={handleDrop}
      onDragOver={handleDragOver}
    >
      <h2>Diagram Canvas</h2>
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