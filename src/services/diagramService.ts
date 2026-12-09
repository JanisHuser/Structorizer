/**
 * Service for managing diagram structure, element creation, and nesting
 */
import type { DiagramElement } from '../types/index';

export class DiagramService {
  /**
   * Creates a new diagram element
   * @param type The type of element to create
   * @param content The content of the element
   * @returns A new diagram element
   */
  createElement(type: string, content: string): DiagramElement {
    return {
      id: this.generateId(),
      type,
      content,
      children: []
    };
  }

  /**
   * Creates a new diagram element with children
   * @param type The type of element to create
   * @param content The content of the element
   * @param children The child elements
   * @returns A new diagram element with children
   */
  createElementWithChildren(type: string, content: string, children: DiagramElement[]): DiagramElement {
    return {
      id: this.generateId(),
      type,
      content,
      children
    };
  }

  /**
   * Generates a unique ID for diagram elements
   * @returns A unique identifier string
   */
  generateId(): string {
    return 'elem_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
  }

  /**
   * Adds a child element to a parent element
   * @param parent The parent element
   * @param child The child element to add
   * @returns The updated parent element
   */
  addChild(parent: DiagramElement, child: DiagramElement): DiagramElement {
    if (!parent.children) {
      parent.children = [];
    }
    parent.children.push(child);
    return parent;
  }

  /**
   * Removes a child element from a parent element
   * @param parent The parent element
   * @param childId The ID of the child to remove
   * @returns The updated parent element or null if not found
   */
  removeChild(parent: DiagramElement, childId: string): DiagramElement | null {
    if (!parent.children) {
      return null;
    }
    
    const index = parent.children.findIndex(child => child.id === childId);
    if (index !== -1) {
      parent.children.splice(index, 1);
      return parent;
    }
    
    return null;
  }

  /**
   * Finds an element by ID in the diagram structure
   * @param diagram The diagram to search in
   * @param id The ID of the element to find
   * @returns The found element or null if not found
   */
  findElement(diagram: DiagramElement[], id: string): DiagramElement | null {
    for (const element of diagram) {
      if (element.id === id) {
        return element;
      }
      
      if (element.children && element.children.length > 0) {
        const found = this.findElement(element.children, id);
        if (found) {
          return found;
        }
      }
    }
    
    return null;
  }

  /**
   * Updates an existing element
   * @param diagram The diagram containing the element
   * @param id The ID of the element to update
   * @param updates The updates to apply
   * @returns The updated element or null if not found
   */
  updateElement(diagram: DiagramElement[], id: string, updates: Partial<DiagramElement>): DiagramElement | null {
    const element = this.findElement(diagram, id);
    if (!element) {
      return null;
    }
    
    Object.assign(element, updates);
    return element;
  }

  /**
   * Removes an element from the diagram
   * @param diagram The diagram to remove from
   * @param id The ID of the element to remove
   * @returns True if element was removed, false otherwise
   */
  removeElement(diagram: DiagramElement[], id: string): boolean {
    for (let i = 0; i < diagram.length; i++) {
      if (diagram[i].id === id) {
        diagram.splice(i, 1);
        return true;
      }
      
      // Check if children exists and is an array before accessing its length
      const children = diagram[i].children;
      if (Array.isArray(children) && children.length > 0) {
        if (this.removeElement(children, id)) {
          return true;
        }
      }
    }
    
    return false;
  }

  /**
   * Gets all elements from the diagram including nested ones
   * @param diagram The diagram to traverse
   * @returns An array of all elements in the diagram
   */
  getAllElements(diagram: DiagramElement[]): DiagramElement[] {
    const elements: DiagramElement[] = [];
    
    for (const element of diagram) {
      elements.push(element);
      if (element.children && element.children.length > 0) {
        elements.push(...this.getAllElements(element.children));
      }
    }
    
    return elements;
  }

  /**
   * Gets the root elements from a diagram
   * @param diagram The diagram to get root elements from
   * @returns An array of root elements
   */
  getRootElements(diagram: DiagramElement[]): DiagramElement[] {
    return diagram;
  }

  /**
   * Checks if an element is a root element (no parent)
   * @param diagram The diagram containing the element
   * @param id The ID of the element to check
   * @returns True if the element is a root element, false otherwise
   */
  isRootElement(diagram: DiagramElement[], id: string): boolean {
    return diagram.some(element => element.id === id);
  }

  /**
   * Serializes a diagram to JSON
   * @param diagram The diagram to serialize
   * @returns A JSON string representation of the diagram
   */
  serializeDiagram(diagram: DiagramElement[]): string {
    return JSON.stringify(diagram);
  }

  /**
   * Deserializes a JSON string to a diagram
   * @param json The JSON string to deserialize
   * @returns A diagram structure
   */
  deserializeDiagram(json: string): DiagramElement[] {
    try {
      return JSON.parse(json);
    } catch (error) {
      console.error('Error deserializing diagram:', error);
      return [];
    }
  }

  /**
   * Creates a deep copy of a diagram element
   * @param element The element to copy
   * @returns A deep copy of the element
   */
  cloneElement(element: DiagramElement): DiagramElement {
    const clonedElement = { ...element };
    
    if (element.children && element.children.length > 0) {
      clonedElement.children = element.children.map(child => this.cloneElement(child));
    }
    
    return clonedElement;
  }

  /**
   * Creates a deep copy of a diagram
   * @param diagram The diagram to copy
   * @returns A deep copy of the diagram
   */
  cloneDiagram(diagram: DiagramElement[]): DiagramElement[] {
    return diagram.map(element => this.cloneElement(element));
  }
}

export const diagramService = new DiagramService();