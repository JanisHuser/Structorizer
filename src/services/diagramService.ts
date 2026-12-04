/**
 * Service for managing diagram structure, element creation, nesting
 */
import { undoRedoService } from './undoRedoService';

export class DiagramService {
  private diagram: DiagramElement[] = [];
  private undoRedoService = undoRedoService;

  /**
   * Creates a new diagram element
   */
  createElement(type: string, content: string): Promise<DiagramElement> {
    // Not implemented yet (S1)
    throw new Error('Not implemented yet (S1)');
  }

  /**
   * Adds an element to another element (nesting)
   */
  addElementToParent(parentId: string, childElement: DiagramElement): Promise<void> {
    // Not implemented yet (S1)
    throw new Error('Not implemented yet (S1)');
  }

  /**
   * Removes an element from the diagram
   */
  removeElement(elementId: string): Promise<void> {
    // Not implemented yet (S1)
    throw new Error('Not implemented yet (S1)');
  }

  /**
   * Updates an element's content
   */
  updateElementContent(elementId: string, newContent: string): Promise<void> {
    // Not implemented yet (S1)
    throw new Error('Not implemented yet (S1)');
  }

  /**
   * Gets the current diagram
   */
  getDiagram(): DiagramElement[] {
    return this.diagram;
  }

  /**
   * Sets the diagram
   */
  setDiagram(diagram: DiagramElement[]): void {
    this.diagram = diagram;
  }
}

export const diagramService = new DiagramService();