import React from 'react';

/**
 * Displays available elements for dragging to canvas
 */
export const ElementPalette: React.FC = () => {
  // Element types that can be dragged to the canvas
  const elementTypes = [
    { type: 'instruction', label: 'Instruction' },
    { type: 'if', label: 'If Statement' },
    { type: 'while', label: 'While Loop' },
    { type: 'doWhile', label: 'Do-While Loop' },
    { type: 'for', label: 'For Loop' },
    { type: 'switch', label: 'Switch Statement' },
    { type: 'call', label: 'Function Call' }
  ];

  // Handle drag start event
  const handleDragStart = (e: React.DragEvent, elementType: string) => {
    e.dataTransfer.setData('elementType', elementType);
  };

  return (
    <div className="element-palette">
      <h2>Element Palette</h2>
      <p>Drag elements to the canvas:</p>
      <ul>
        {elementTypes.map((element) => (
          <li 
            key={element.type}
            draggable
            onDragStart={(e) => handleDragStart(e, element.type)}
            className="palette-element"
          >
            {element.label}
          </li>
        ))}
      </ul>
    </div>
  );
};