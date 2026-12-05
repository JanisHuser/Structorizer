import React from 'react';
import './ElementPalette.css';

interface ElementPaletteProps {
  onElementDragStart?: (elementType: string) => void;
}

export const ElementPalette: React.FC<ElementPaletteProps> = ({ onElementDragStart }) => {
  // Element types available in the palette
  const elementTypes = [
    { type: 'instruction', label: 'Instruction' },
    { type: 'if', label: 'If Statement' },
    { type: 'while', label: 'While Loop' },
    { type: 'doWhile', label: 'Do-While Loop' },
    { type: 'for', label: 'For Loop' },
    { type: 'switch', label: 'Switch Statement' },
    { type: 'call', label: 'Function Call' }
  ];

  const handleDragStart = (e: React.DragEvent, elementType: string) => {
    e.dataTransfer.setData('elementType', elementType);
    if (onElementDragStart) {
      onElementDragStart(elementType);
    }
  };

  return (
    <div className="element-palette">
      <h2>Element Palette</h2>
      <div className="palette-elements">
        {elementTypes.map((element) => (
          <div
            key={element.type}
            className={`palette-element element-${element.type}`}
            draggable
            onDragStart={(e) => handleDragStart(e, element.type)}
          >
            {element.label}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ElementPalette;