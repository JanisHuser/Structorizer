/**
 * Service for converting diagram to Java and Python code
 */
export class CodeGenerationService {
  /**
   * Generates Java code from a diagram
   * @param diagram The diagram to generate code from
   * @returns The generated Java code as a string
   */
  generateJavaCode(diagram: any): string {
    if (!diagram || diagram.length === 0) {
      return '';
    }
    
    let javaCode = 'public class Main {\n';
    javaCode += '  public static void main(String[] args) {\n';
    
    // Generate code for each top-level element
    diagram.forEach((element: any) => {
      javaCode += this.elementToCode(element, 2, 'java');
    });
    
    javaCode += '  }\n';
    javaCode += '}';
    
    return javaCode;
  }

  /**
   * Generates Python code from a diagram
   * @param diagram The diagram to generate code from
   * @returns The generated Python code as a string
   */
  generatePythonCode(diagram: any): string {
    if (!diagram || diagram.length === 0) {
      return '';
    }
    
    let pythonCode = 'def main():\n';
    
    // Generate code for each top-level element
    diagram.forEach((element: any) => {
      pythonCode += this.elementToCode(element, 2, 'python');
    });
    
    pythonCode += '\nif __name__ == "__main__":\n';
    pythonCode += '    main()\n';
    
    return pythonCode;
  }

  /**
   * Converts a diagram element to code in the specified language
   * @param element The diagram element to convert
   * @param indentLevel The indentation level
   * @param language The target language ('java' or 'python')
   * @returns Generated code for the element
   */
  private elementToCode(element: any, indentLevel: number, language: 'java' | 'python'): string {
    const indent = ' '.repeat(indentLevel);
    let code = '';
    
    switch (element.type) {
      case 'instruction':
        if (language === 'java') {
          code += `${indent}${element.content};\n`;
        } else {
          code += `${indent}${element.content}\n`;
        }
        break;
        
      case 'if':
        if (language === 'java') {
          code += `${indent}if (${element.content}) {\n`;
        } else {
          code += `${indent}if ${element.content}:\n`;
        }
        if (element.children && element.children.length > 0) {
          element.children.forEach((child: any) => {
            code += this.elementToCode(child, indentLevel + 2, language);
          });
        }
        if (language === 'java') {
          code += `${indent}}\n`;
        } else {
          code += `${indent}pass\n`;
        }
        break;
        
      case 'while':
        if (language === 'java') {
          code += `${indent}while (${element.content}) {\n`;
        } else {
          code += `${indent}while ${element.content}:\n`;
        }
        if (element.children && element.children.length > 0) {
          element.children.forEach((child: any) => {
            code += this.elementToCode(child, indentLevel + 2, language);
          });
        }
        if (language === 'java') {
          code += `${indent}}\n`;
        } else {
          code += `${indent}pass\n`;
        }
        break;
        
      case 'doWhile':
        if (language === 'java') {
          // Java doesn't have do-while, so we'll implement it as while loop with condition
          code += `${indent}while (${element.content}) {\n`;
          if (element.children && element.children.length > 0) {
            element.children.forEach((child: any) => {
              code += this.elementToCode(child, indentLevel + 2, language);
            });
          }
          code += `${indent}}\n`;
        } else {
          // Python doesn't have do-while, so we'll implement it as while loop with condition
          code += `${indent}while True:\n`;
          if (element.children && element.children.length > 0) {
            element.children.forEach((child: any) => {
              code += this.elementToCode(child, indentLevel + 2, language);
            });
          }
          code += `${indent}if not ${element.content}:\n`;
          code += `${indent}    break\n`;
        }
        break;
        
      case 'for':
        if (language === 'java') {
          code += `${indent}for (${element.content}) {\n`;
        } else {
          code += `${indent}for ${element.content}:\n`;
        }
        if (element.children && element.children.length > 0) {
          element.children.forEach((child: any) => {
            code += this.elementToCode(child, indentLevel + 2, language);
          });
        }
        if (language === 'java') {
          code += `${indent}}\n`;
        } else {
          code += `${indent}pass\n`;
        }
        break;
        
      case 'switch':
        if (language === 'java') {
          code += `${indent}switch (${element.content}) {\n`;
          if (element.children && element.children.length > 0) {
            element.children.forEach((child: any) => {
              code += this.elementToCode(child, indentLevel + 2, language);
            });
          }
          code += `${indent}}\n`;
        } else {
          // Python doesn't have switch, so we'll implement it as if-elif-else chain
          // For now, just generate a basic structure - more complex handling needed for real switch cases
          code += `${indent}if ${element.content}:\n`;
          if (element.children && element.children.length > 0) {
            element.children.forEach((child: any) => {
              code += this.elementToCode(child, indentLevel + 2, language);
            });
          }
          code += `${indent}else:\n`;
          code += `${indent}    pass\n`;
        }
        break;
        
      case 'call':
        if (language === 'java') {
          code += `${indent}${element.content};\n`;
        } else {
          code += `${indent}${element.content}\n`;
        }
        break;
        
      default:
        if (language === 'java') {
          code += `${indent}// ${element.type}: ${element.content}\n`;
        } else {
          code += `${indent}# ${element.type}: ${element.content}\n`;
        }
    }
    
    return code;
  }
}

export const codeGenerationService = new CodeGenerationService();