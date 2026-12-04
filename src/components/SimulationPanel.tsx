import React, { useState } from 'react';

interface SimulationPanelProps {
  onRun?: () => void;
  onPause?: () => void;
  onResume?: () => void;
  onStep?: () => void;
  onReset?: () => void;
}

export const SimulationPanel: React.FC<SimulationPanelProps> = ({ 
  onRun, 
  onPause, 
  onResume, 
  onStep, 
  onReset 
}) => {
  const [isRunning, setIsRunning] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [variables, setVariables] = useState<{[key: string]: any}>({});

  const handleRun = () => {
    setIsRunning(true);
    if (onRun) onRun();
  };

  const handlePause = () => {
    setIsRunning(false);
    if (onPause) onPause();
  };

  const handleResume = () => {
    setIsRunning(true);
    if (onResume) onResume();
  };

  const handleStep = () => {
    if (onStep) onStep();
    setCurrentStep(prev => prev + 1);
  };

  const handleReset = () => {
    setIsRunning(false);
    setCurrentStep(0);
    setVariables({});
    if (onReset) onReset();
  };

  return (
    <div className="simulation-panel">
      <h2>Simulation</h2>
      
      <div className="simulation-controls">
        <button onClick={handleRun} disabled={isRunning}>
          Run
        </button>
        <button onClick={handlePause} disabled={!isRunning}>
          Pause
        </button>
        <button onClick={handleResume} disabled={isRunning}>
          Resume
        </button>
        <button onClick={handleStep}>
          Step
        </button>
        <button onClick={handleReset}>
          Reset
        </button>
      </div>

      <div className="simulation-info">
        <p>Current Step: {currentStep}</p>
        <div className="variables-display">
          <h3>Variables</h3>
          <pre>
            {Object.keys(variables).length > 0 
              ? JSON.stringify(variables, null, 2) 
              : 'No variables tracked yet'}
          </pre>
        </div>
      </div>
    </div>
  );
};

export default SimulationPanel;