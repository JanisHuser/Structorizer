import React, { useState, useEffect } from 'react';
import './CodeView.css';
import { codeGenerationService } from '../services/codeGenerationService';
import type { DiagramElement } from '../types/index';

interface CodeViewProps {
  diagramElements?: DiagramElement[];
}

const CodeView: React.FC<CodeViewProps> = ({ diagramElements }) => {
  const [javaCode, setJavaCode] = useState<string>('// Java code will appear here');
  const [pythonCode, setPythonCode] = useState<string>('# Python code will appear here');
  const [selectedLanguage, setSelectedLanguage] = useState<'java' | 'python'>('java');

  useEffect(() => {
    if (diagramElements && diagramElements.length > 0) {
      generateCode();
    }
  }, [diagramElements]);

  const generateCode = () => {
    if (!diagramElements || diagramElements.length === 0) {
      setJavaCode('// Java code will appear here');
      setPythonCode('# Python code will appear here');
      return;
    }

    try {
      const generatedJavaCode = codeGenerationService.generateJavaCode(diagramElements);
      const generatedPythonCode = codeGenerationService.generatePythonCode(diagramElements);
      
      setJavaCode(generatedJavaCode);
      setPythonCode(generatedPythonCode);
    } catch (error) {
      console.error('Error generating code:', error);
      setJavaCode('// Error generating Java code');
      setPythonCode('// Error generating Python code');
    }
  };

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
        <button 
          className="generate-code-button"
          onClick={generateCode}
          title="Generate Code"
        >
          Generate Code
        </button>
      </div>
      
      <pre className="code-content">
        {getCodeContent()}
      </pre>
    </div>
  );
};

export default CodeView;