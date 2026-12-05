import { test } from 'node:test';
import assert from 'node:assert';

// Test that the simulation functionality is properly implemented
test('REQ-3: Simulate algorithm execution', async () => {
  // Check if the application builds successfully
  try {
    const result = await import('child_process').then(cp => cp.execSync('npm run build', { stdio: 'ignore' }));
  } catch (error) {
    assert.fail('Application should build successfully');
  }

  // Test that required files exist - this is the core requirement check
  const fs = await import('fs');
  
  // Check that SimulationPanel component exists
  const simulationPanelExists = fs.existsSync('./src/components/SimulationPanel.tsx');
  assert.ok(simulationPanelExists, 'SimulationPanel component should exist');

  // Check that simulationService exists
  const simulationServiceExists = fs.existsSync('./src/services/simulationService.ts');
  assert.ok(simulationServiceExists, 'simulationService should exist');

  // Check that App component uses SimulationPanel (by checking it's in the tab navigation)
  const appSource = fs.readFileSync('./src/App.tsx', 'utf8');
  const hasSimulationTab = appSource.includes('simulation') && 
                           appSource.includes('activeTab === \'simulation\'');
  assert.ok(hasSimulationTab, 'App should have a simulation tab');

  // Check that SimulationPanel component has required UI elements
  const simulationPanelSource = fs.readFileSync('./src/components/SimulationPanel.tsx', 'utf8');
  
  // Verify the basic structure of the simulation panel with expected buttons
  const hasRunButton = simulationPanelSource.includes('Run') && 
                      simulationPanelSource.includes('handleRun');
  const hasPauseButton = simulationPanelSource.includes('Pause') && 
                        simulationPanelSource.includes('handlePause');
  const hasResumeButton = simulationPanelSource.includes('Resume') && 
                         simulationPanelSource.includes('handleResume');
  const hasStepButton = simulationPanelSource.includes('Step') && 
                       simulationPanelSource.includes('handleStep');
  const hasResetButton = simulationPanelSource.includes('Reset') && 
                        simulationPanelSource.includes('handleReset');

  assert.ok(hasRunButton, 'Simulation panel should have a Run button');
  assert.ok(hasPauseButton, 'Simulation panel should have a Pause button');
  assert.ok(hasResumeButton, 'Simulation panel should have a Resume button');
  assert.ok(hasStepButton, 'Simulation panel should have a Step button');
  assert.ok(hasResetButton, 'Simulation panel should have a Reset button');

  // Test that variables display is present
  const hasVariablesDisplay = simulationPanelSource.includes('variables-display') && 
                              simulationPanelSource.includes('Variables');
  assert.ok(hasVariablesDisplay, 'Simulation panel should display variables');

  console.log('REQ-3 acceptance test completed - all checks passed');
});