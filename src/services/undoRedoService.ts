/**
 * Service for managing undo/redo functionality for diagram editing operations
 */
export class UndoRedoService {
  private undoStack: any[] = [];
  private redoStack: any[] = [];
  private maxHistorySize = 50;

  /**
   * Records an action to the undo stack
   */
  recordAction(action: any): void {
    // Clear redo stack when a new action is recorded
    this.redoStack = [];
    
    // Add action to undo stack
    this.undoStack.push(action);
    
    // Limit history size to maxHistorySize
    if (this.undoStack.length > this.maxHistorySize) {
      this.undoStack.shift();
    }
  }

  /**
   * Performs an undo operation
   */
  undo(): any | null {
    if (this.undoStack.length === 0) {
      return null;
    }
    
    const action = this.undoStack.pop();
    this.redoStack.push(action);
    return action;
  }

  /**
   * Performs a redo operation
   */
  redo(): any | null {
    if (this.redoStack.length === 0) {
      return null;
    }
    
    const action = this.redoStack.pop();
    this.undoStack.push(action);
    return action;
  }

  /**
   * Checks if undo is possible
   */
  canUndo(): boolean {
    return this.undoStack.length > 0;
  }

  /**
   * Checks if redo is possible
   */
  canRedo(): boolean {
    return this.redoStack.length > 0;
  }

  /**
   * Clears the undo/redo history
   */
  clear(): void {
    this.undoStack = [];
    this.redoStack = [];
  }

  /**
   * Gets the current undo stack size
   */
  getUndoStackSize(): number {
    return this.undoStack.length;
  }

  /**
   * Gets the current redo stack size
   */
  getRedoStackSize(): number {
    return this.redoStack.length;
  }
}

export const undoRedoService = new UndoRedoService();