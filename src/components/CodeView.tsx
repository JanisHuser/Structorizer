import React, { useState, useEffect } from 'react';
import { diagramService } from '../services/diagramService';
import { codeGenerationService } from '../services/codeGenerationService';

const CodeView: React.FC = () => {
  const [javaCode, setJavaCode] = useState<string>('// Java code will appear here');
  const [pythonCode, setPythonCode] = useState<string>('# Python code will appear here');
  const [selectedLanguage, setSelectedLanguage] = useState<'java' | 'python'>('java');

  useEffect(() => {
    // Generate code when component mounts
    const generateCode = () => {
      const currentDiagram = diagramService.getDiagram();
      if (currentDiagram && Array.isArray(currentDiagram)) {
        try {
          const generatedJavaCode = codeGenerationService.generateJavaCode(currentDiagram);
          const generatedPythonCode = codeGenerationService.generatePythonCode(currentDiagram);
          
          setJavaCode(generatedJavaCode);
          setPythonCode(generatedPythonCode);
        } catch (error) {
          console.error('Error generating code:', error);
          setJavaCode('// Error generating Java code');
          setPythonCode('// Error generating Python code');
        }
      }
    };

    generateCode();
    
    // Optional: Set up a listener for diagram changes if needed
    // This would require more complex state management or event system
    
  }, []);

  const handleLanguageChange = (lang: 'java' | 'python') => {
    setSelectedLanguage(lang);
  };

  const getCodeContent = () => {
    return selectedLanguage === 'java' ? javaCode : pythonCode;
  };

  return (
    <div className="code-view">
      <div className="code-header">
        <h2>Generated Code</h2>
        <div className="language-selector">
          <button 
            className={selectedLanguage === 'java' ? 'active' : ''}
            onClick={() => handleLanguageChange('java')}
          >
            Java
          </button>
          <button 
            className={selectedLanguage === 'python' ? 'active' : ''}
            onClick={() => handleLanguageChange('python')}
          >
            Python
          </button>
        </div>
      </div>
      
      <pre className="code-content">
        {getCodeContent()}
      </pre>
    </div>
  );
};

export default CodeView;