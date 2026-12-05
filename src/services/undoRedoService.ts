/**
 * Service for managing undo/redo functionality in the diagram editor.
 */
export class UndoRedoService {
  private history: { action: string; payload: any }[] = [];
  private currentIndex: number = -1;

  /**
   * Records an action to the history
   * @param action The action name
   * @param payload The action data
   */
  pushAction(action: string, payload: any): void {
    // Remove all actions after current index (when we undo something and then do a new action)
    this.history = this.history.slice(0, this.currentIndex + 1);
    
    // Add the new action
    this.history.push({ action, payload });
    this.currentIndex = this.history.length - 1;
    
    // Limit history to 50 actions
    if (this.history.length > 50) {
      this.history = this.history.slice(-50);
      this.currentIndex = 49; // Index of the last element in the limited array
    }
  }

  /**
   * Checks if undo is possible
   */
  canUndo(): boolean {
    return this.currentIndex >= 0;
  }

  /**
   * Checks if redo is possible
   */
  canRedo(): boolean {
    return this.currentIndex < this.history.length - 1;
  }

  /**
   * Undoes the last action
   */
  undo(): { action: string; payload: any } | null {
    if (!this.canUndo()) {
      return null;
    }
    
    const action = this.history[this.currentIndex];
    this.currentIndex--;
    return action;
  }

  /**
   * Redoes the last undone action
   */
  redo(): { action: string; payload: any } | null {
    if (!this.canRedo()) {
      return null;
    }
    
    this.currentIndex++;
    const action = this.history[this.currentIndex];
    return action;
  }

  /**
   * Clears the history
   */
  clear(): void {
    this.history = [];
    this.currentIndex = -1;
  }

  /**
   * Gets the current length of the history
   */
  getHistoryLength(): number {
    return this.history.length;
  }
}

export const undoRedoService = new UndoRedoService();