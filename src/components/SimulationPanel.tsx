import React, { useState, useEffect } from 'react';
import { DiagramElement } from '../types';
import { simulationService } from '../services/simulationService';

interface SimulationPanelProps {
  diagramElements?: DiagramElement[];
  onSimulationStart?: () => void;
  onSimulationStep?: () => void;
  onSimulationPause?: () => void;
  onSimulationReset?: () => void;
}

const SimulationPanel: React.FC<SimulationPanelProps> = ({ 
  diagramElements,
  onSimulationStart,
  onSimulationStep,
  onSimulationPause,
  onSimulationReset
}) => {
  const [isRunning, setIsRunning] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [variables, setVariables] = useState<Record<string, any>>({});
  const [executionStack, setExecutionStack] = useState<any[]>([]);

  useEffect(() => {
    // Listen to simulation service updates
    const updateHandler = (updatedVariables: Record<string, any>, step: number) => {
      setVariables(updatedVariables);
      setCurrentStep(step);
    };

    const stackUpdateHandler = (stack: any[]) => {
      setExecutionStack(stack);
    };

    simulationService.onUpdate(updateHandler);
    simulationService.onStackUpdate(stackUpdateHandler);

    return () => {
      simulationService.offUpdate(updateHandler);
      simulationService.offStackUpdate(stackUpdateHandler);
    };
  }, []);

  const handleRun = () => {
    if (diagramElements && diagramElements.length > 0) {
      simulationService.startSimulation(diagramElements);
      setIsRunning(true);
    }
  };

  const handlePause = () => {
    simulationService.pauseSimulation();
    setIsRunning(false);
  };

  const handleResume = () => {
    simulationService.resumeSimulation();
    setIsRunning(true);
  };

  const handleStep = () => {
    // For step-by-step execution, we need to call nextStep
    if (diagramElements && diagramElements.length > 0) {
      simulationService.nextStep().then(() => {
        // The service handles the update internally
      });
    }
  };

  const handleReset = () => {
    simulationService.resetSimulation();
    setCurrentStep(0);
    setVariables({});
  };

  return (
    <div className="simulation-panel">
      <h2>Simulation</h2>
      
      <div className="simulation-controls">
        {!isRunning ? (
          <button onClick={handleRun} disabled={!diagramElements || diagramElements.length === 0}>
            Run
          </button>
        ) : (
          <button onClick={handlePause}>
            Pause
          </button>
        )}
        <button onClick={handleStep} disabled={!isRunning}>
          Step
        </button>
        {isRunning && (
          <button onClick={handleResume}>
            Resume
          </button>
        )}
        <button onClick={handleReset}>
          Reset
        </button>
      </div>

      <div className="variables-display">
        <h3>Variables</h3>
        <pre>{JSON.stringify(variables, null, 2)}</pre>
      </div>

      <div className="execution-stack">
        <h3>Execution Stack</h3>
        <ul>
          {executionStack.map((item, index) => (
            <li key={index}>{item.type || item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default SimulationPanel;