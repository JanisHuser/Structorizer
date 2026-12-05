import { describe, it, expect } from 'vitest';
import { codeGenerationService } from './codeGenerationService';

describe('codeGenerationService', () => {
  it('should be defined', () => {
    expect(codeGenerationService).toBeDefined();
  });

  it('should generate valid Python code for simple if statement', () => {
    const diagram = [{
      id: '1',
      type: 'if',
      content: 'x > 0',
      children: [
        {
          id: '2',
          type: 'instruction',
          content: 'print("positive")'
        }
      ]
    }];
    
    const pythonCode = codeGenerationService.generatePythonCode(diagram);
    expect(pythonCode).toContain('if x > 0:');
    expect(pythonCode).toContain('print("positive")');
  });

  it('should generate valid Python code for while loop', () => {
    const diagram = [{
      id: '1',
      type: 'while',
      content: 'x < 10',
      children: [
        {
          id: '2',
          type: 'instruction',
          content: 'x += 1'
        }
      ]
    }];
    
    const pythonCode = codeGenerationService.generatePythonCode(diagram);
    expect(pythonCode).toContain('while x < 10:');
    expect(pythonCode).toContain('x += 1');
  });

  it('should generate valid Python code for doWhile (as while True with break)', () => {
    const diagram = [{
      id: '1',
      type: 'doWhile',
      content: 'condition',
      children: [
        {
          id: '2',
          type: 'instruction',
          content: 'print("hello")'
        }
      ]
    }];
    
    const pythonCode = codeGenerationService.generatePythonCode(diagram);
    expect(pythonCode).toContain('while True:');
    expect(pythonCode).toContain('if not condition:');
    expect(pythonCode).toContain('break');
  });
});