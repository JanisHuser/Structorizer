import React from 'react';

/**
 * Shows generated code in Java and Python
 */
export const CodeView: React.FC = () => {
  // Mock code generation - in later sprints this will be connected to actual service
  const javaCode = `public class MyAlgorithm {
    public static void main(String[] args) {
        // Generated Java code
        System.out.println("Hello World");
    }
}`;

  const pythonCode = `def my_algorithm():
    # Generated Python code
    print("Hello World")

my_algorithm()`;

  return (
    <div className="code-view">
      <h2>Generated Code</h2>
      <div className="code-panel">
        <h3>Java Code:</h3>
        <pre>{javaCode}</pre>
        <h3>Python Code:</h3>
        <pre>{pythonCode}</pre>
      </div>
    </div>
  );
};