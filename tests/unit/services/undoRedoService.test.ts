import { describe, it, expect, beforeEach } from 'vitest';
import { undoRedoService } from '../../../src/services/undoRedoService';

describe('UndoRedoService', () => {
  beforeEach(() => {
    // Reset the service before each test
    undoRedoService.clear();
  });

  it('should initialize with empty history', () => {
    expect(undoRedoService.canUndo()).toBe(false);
    expect(undoRedoService.canRedo()).toBe(false);
  });

  it('should add actions to history and allow undo', () => {
    undoRedoService.pushAction('addElement', { type: 'instruction', content: 'test' });
    expect(undoRedoService.canUndo()).toBe(true);
    expect(undoRedoService.canRedo()).toBe(false);
  });

  it('should be able to undo actions', () => {
    undoRedoService.pushAction('addElement', { type: 'instruction', content: 'test1' });
    undoRedoService.pushAction('addElement', { type: 'instruction', content: 'test2' });
    
    const action = undoRedoService.undo();
    expect(action).not.toBeNull();
    expect(undoRedoService.canUndo()).toBe(true);
    expect(undoRedoService.canRedo()).toBe(true);
  });

  it('should be able to redo actions', () => {
    undoRedoService.pushAction('addElement', { type: 'instruction', content: 'test1' });
    undoRedoService.pushAction('addElement', { type: 'instruction', content: 'test2' });
    undoRedoService.undo();
    
    const action = undoRedoService.redo();
    expect(action).not.toBeNull();
    expect(undoRedoService.canUndo()).toBe(true);
    expect(undoRedoService.canRedo()).toBe(false);
  });

  it('should clear history when requested', () => {
    undoRedoService.pushAction('addElement', { type: 'instruction', content: 'test' });
    undoRedoService.clear();
    
    expect(undoRedoService.canUndo()).toBe(false);
    expect(undoRedoService.canRedo()).toBe(false);
  });

  it('should limit history to 50 actions', () => {
    // Add more than 50 actions
    for (let i = 0; i < 60; i++) {
      undoRedoService.pushAction('addElement', { type: 'instruction', content: `test${i}` });
    }
    
    // Should only have 50 actions
    expect(undoRedoService.getHistoryLength()).toBe(50);
  });
});