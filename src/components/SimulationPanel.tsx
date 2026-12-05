import React, { useState, useEffect } from 'react';
import { DiagramElement } from '../types';
import { simulationService } from '../services/simulationService';

interface SimulationPanelProps {
  diagramElements: DiagramElement[];
}

interface SimulationState {
  isRunning: boolean;
  isPaused: boolean;
  currentStep: number;
  totalSteps: number;
  variables: Record<string, any>;
  executionStack: any[];
}

const SimulationPanel: React.FC<SimulationPanelProps> = ({ diagramElements }) => {
  const [state, setState] = useState<SimulationState>({
    isRunning: false,
    isPaused: false,
    currentStep: 0,
    totalSteps: 0,
    variables: {},
    executionStack: [],
  });

  useEffect(() => {
    // Initialize the simulation service with diagram elements when component mounts
    simulationService.initialize(diagramElements);
    
    // Set up callbacks for simulation updates
    const handleVariableUpdate = (variables: Record<string, any>, step: number) => {
      setState(prev => ({
        ...prev,
        variables,
        currentStep: step
      }));
    };

    const handleStackUpdate = (stack: any[]) => {
      setState(prev => ({
        ...prev,
        executionStack: stack
      }));
    };

    const handleStepChange = (step: number, totalSteps: number) => {
      setState(prev => ({
        ...prev,
        currentStep: step,
        totalSteps
      }));
    };

    const handleExecutionEnd = () => {
      setState(prev => ({
        ...prev,
        isRunning: false,
        isPaused: false
      }));
    };

    simulationService.onUpdate(handleVariableUpdate);
    simulationService.onStackUpdate(handleStackUpdate);
    simulationService.onStepChange(handleStepChange);
    simulationService.onExecutionEnd(handleExecutionEnd);

    return () => {
      // Clean up callbacks
      simulationService.offUpdate(handleVariableUpdate);
      simulationService.offStackUpdate(handleStackUpdate);
      simulationService.offStepChange(handleStepChange);
      simulationService.offExecutionEnd(handleExecutionEnd);
    };
  }, [diagramElements]);

  const handleRun = () => {
    simulationService.start();
    setState(prev => ({ ...prev, isRunning: true, isPaused: false }));
  };

  const handlePause = () => {
    simulationService.pause();
    setState(prev => ({ ...prev, isRunning: false, isPaused: true }));
  };

  const handleResume = () => {
    simulationService.resume();
    setState(prev => ({ ...prev, isRunning: true, isPaused: false }));
  };

  const handleReset = () => {
    // Re-initialize the simulation service with diagram elements
    simulationService.initialize(diagramElements);
    setState(prev => ({ 
      ...prev, 
      isRunning: false, 
      isPaused: false,
      currentStep: 0,
      variables: {}
    }));
  };

  const handleStop = () => {
    simulationService.stop();
    setState({
      isRunning: false,
      isPaused: false,
      currentStep: 0,
      totalSteps: 0,
      variables: {},
      executionStack: [],
    });
  };

  const handleNext = () => {
    simulationService.next();
  };

  const handlePrevious = () => {
    simulationService.previous();
  };

  return (
    <div className="simulation-panel">
      <h2>Simulation</h2>
      <div className="controls">
        <button onClick={handleRun} disabled={state.isRunning}>
          Run
        </button>
        <button onClick={handlePause} disabled={!state.isRunning || state.isPaused}>
          Pause
        </button>
        <button onClick={handleResume} disabled={!state.isPaused}>
          Resume
        </button>
        <button onClick={handleStop} disabled={!state.isRunning && !state.isPaused}>
          Stop
        </button>
        <button onClick={handleNext} disabled={!state.isRunning && !state.isPaused}>
          Next Step
        </button>
        <button onClick={handlePrevious} disabled={!state.isRunning && !state.isPaused}>
          Previous Step
        </button>
      </div>
      
      <div className="status">
        <p>Step: {state.currentStep + 1} / {state.totalSteps}</p>
        <p>Status: {state.isRunning ? 'Running' : state.isPaused ? 'Paused' : 'Stopped'}</p>
      </div>
      
      <div className="variables-display">
        <h3>Variables</h3>
        <ul>
          {Object.entries(state.variables).map(([key, value]) => (
            <li key={key}>{key}: {String(value)}</li>
          ))}
        </ul>
      </div>
      
      <div className="execution-stack">
        <h3>Execution Stack</h3>
        <ul>
          {state.executionStack.map((element, index) => (
            <li key={index}>{element.type}: {element.content}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default SimulationPanel;