// Simple test to check Python code generation
import { codeGenerationService } from './services/codeGenerationService';

// Test with a simple diagram
const simpleDiagram = [
  {
    id: '1',
    type: 'instruction',
    content: 'x = 5'
  },
  {
    id: '2',
    type: 'if',
    content: 'x > 0',
    children: [
      {
        id: '3',
        type: 'instruction',
        content: 'print("positive")'
      }
    ]
  }
];

console.log('Testing Python code generation:');
const pythonCode = codeGenerationService.generatePythonCode(simpleDiagram);
console.log(pythonCode);

console.log('\nTesting Java code generation:');
const javaCode = codeGenerationService.generateJavaCode(simpleDiagram);
console.log(javaCode);