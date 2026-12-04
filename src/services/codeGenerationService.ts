/**
 * Service for converting diagram to Java/Python code
 */
export class CodeGenerationService {
  /**
   * Generates Java code from a diagram
   */
  generateJavaCode(diagram: DiagramElement[]): Promise<string> {
    // Not implemented yet (S2)
    throw new Error('Not implemented yet (S2)');
  }

  /**
   * Generates Python code from a diagram
   */
  generatePythonCode(diagram: DiagramElement[]): Promise<string> {
    // Not implemented yet (S2)
    throw new Error('Not implemented yet (S2)');
  }
}

export const codeGenerationService = new CodeGenerationService();