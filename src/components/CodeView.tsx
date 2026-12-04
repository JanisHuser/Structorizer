import React, { useState } from 'react';

interface CodeViewProps {
  javaCode?: string;
  pythonCode?: string;
  language?: 'java' | 'python';
}

export const CodeView: React.FC<CodeViewProps> = ({ 
  javaCode = '', 
  pythonCode = '', 
  language = 'java' 
}) => {
  const [selectedLanguage, setSelectedLanguage] = useState<'java' | 'python'>(language);

  const handleLanguageChange = (lang: 'java' | 'python') => {
    setSelectedLanguage(lang);
  };

  const getCodeContent = () => {
    if (selectedLanguage === 'java') {
      return javaCode || '// Java code will appear here';
    } else {
      return pythonCode || '# Python code will appear here';
    }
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