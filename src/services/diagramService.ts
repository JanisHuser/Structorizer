/**
 * Service for managing diagram structure, element creation, nesting
 */
export class DiagramService {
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
}

export const diagramService = new DiagramService();