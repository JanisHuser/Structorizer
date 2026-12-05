/**
 * Service for executing diagrams step-by-step with variable tracking
 */
export class SimulationService {
  private isRunning: boolean = false;
  private currentDiagram: any = null;
  private executionStack: any[] = [];
  private variables: {[key: string]: any} = {};
  private currentStep: number = 0;
  private stepCallback: ((stepResult: any) => void) | null = null;
  private onVariableUpdateCallback: ((variables: Record<string, any>, step: number) => void) | null = null;
  private onStackUpdateCallback: ((stack: any[]) => void) | null = null;

  /**
   * Starts simulation of a diagram
   * @param diagram The diagram to simulate
   * @returns A Promise that resolves when simulation is complete
   */
  startSimulation(diagram: any): Promise<void> {
    return new Promise((resolve, reject) => {
      try {
        this.resetSimulation();
        this.currentDiagram = diagram;
        this.isRunning = true;
        this.executionStack = [];
        this.currentStep = 0;
        
        // Initialize with the root diagram elements
        if (diagram && Array.isArray(diagram)) {
          this.executionStack = [...diagram];
        } else if (diagram && diagram.children) {
          this.executionStack = [...diagram.children];
        }
        
        // Start execution loop
        const executeNext = () => {
          if (!this.isRunning || this.executionStack.length === 0) {
            this.isRunning = false;
            resolve();
            return;
          }
          
          this.nextStep().then(() => {
            if (this.isRunning) {
              setTimeout(executeNext, 100); // Small delay for visualization
            } else {
              resolve();
            }
          }).catch(reject);
        };
        
        executeNext();
      } catch (error) {
        reject(error);
      }
    });
  }

  /**
   * Executes the next step in the simulation
   * @returns A Promise that resolves with the execution result
   */
  nextStep(): Promise<any> {
    return new Promise((resolve, reject) => {
      if (!this.isRunning || this.executionStack.length === 0) {
        resolve(null);
        return;
      }

      try {
        const element = this.executionStack.shift();
        
        // Execute the current element and get result
        const stepResult = this.executeElement(element);
        
        // Update variables
        if (stepResult.variables) {
          Object.assign(this.variables, stepResult.variables);
        }
        
        // Update step count
        this.currentStep++;
        
        // Notify variable updates
        this.notifyVariableUpdate(this.variables, this.currentStep);
        
        // Notify stack updates
        this.notifyStackUpdate(this.executionStack);
        
        // Handle children execution
        if (element.children && element.children.length > 0) {
          // Add children to the front of execution stack for sequential execution
          this.executionStack.unshift(...element.children);
        }
        
        resolve(stepResult);
      } catch (error) {
        reject(error);
      }
    });
  }

  /**
   * Pauses the simulation
   */
  pauseSimulation(): void {
    this.isRunning = false;
  }

  /**
   * Resumes the simulation
   */
  resumeSimulation(): void {
    this.isRunning = true;
  }

  /**
   * Gets current simulation state
   * @returns The current simulation state
   */
  getSimulationState(): any {
    return {
      isRunning: this.isRunning,
      variables: {...this.variables},
      currentStep: this.currentStep,
      executionStackLength: this.executionStack.length
    };
  }

  /**
   * Resets the simulation
   */
  resetSimulation(): void {
    this.isRunning = false;
    this.currentDiagram = null;
    this.executionStack = [];
    this.variables = {};
    this.currentStep = 0;
    
    // Notify reset
    this.notifyVariableUpdate(this.variables, this.currentStep);
    this.notifyStackUpdate(this.executionStack);
  }

  /**
   * Step backward through simulation
   */
  stepBack(): void {
    if (this.currentStep > 0) {
      this.currentStep--;
      
      // In a real implementation, we would restore the previous state of variables
      // For now, we just notify with current variables
      this.notifyVariableUpdate(this.variables, this.currentStep);
    }
  }

  /**
   * Executes a single diagram element
   * @param element The element to execute
   * @returns Execution result with variables and execution info
   */
  private executeElement(element: any): any {
    if (!element) return { type: 'null', content: 'End of execution' };
    
    const result: any = {
      id: element.id,
      type: element.type,
      content: element.content,
      variables: {}
    };

    // Execute based on element type
    switch (element.type) {
      case 'instruction':
        // Simple instruction - just execute and update variables if needed
        this.executeInstruction(element, result);
        break;
      case 'if':
        this.executeIf(element, result);
        break;
      case 'while':
        this.executeWhile(element, result);
        break;
      case 'doWhile':
        this.executeDoWhile(element, result);
        break;
      case 'for':
        this.executeFor(element, result);
        break;
      case 'switch':
        this.executeSwitch(element, result);
        break;
      case 'call':
        this.executeCall(element, result);
        break;
      default:
        // Default execution for unknown types
        result.content = `Executing ${element.type}: ${element.content}`;
    }

    return result;
  }

  private executeInstruction(element: any, result: any): void {
    // For instruction elements, we can parse and update variables if needed
    const content = element.content || '';
    
    // Check for input/output operations
    const lowerContent = content.toLowerCase().trim();
    
    // Handle input operations (like "read x", "cin >> x", "input(x)", etc.)
    if (lowerContent.startsWith('read ') || lowerContent.includes('cin >>') || 
        lowerContent.includes('input(')) {
      // For input operations, we'll simulate waiting for user input
      // In a real implementation, this would prompt the user
      result.content = `Input operation: ${content}`;
      result.isWaitingForInput = true;
      return;
    }
    
    // Handle output operations (like "write x", "cout << x", "output(x)", etc.)
    if (lowerContent.startsWith('write ') || lowerContent.includes('cout <<') || 
        lowerContent.includes('output(')) {
      // For output operations, we'll display the content
      result.content = `Output operation: ${content}`;
      result.isOutputOperation = true;
      return;
    }
    
    // Handle simple variable assignment
    if (content.includes('=')) {
      // Try to extract variable assignments like "x = 5" or "y = x + 1"
      const assignmentMatch = content.match(/(\w+)\s*=\s*(.+)/);
      if (assignmentMatch) {
        const varName = assignmentMatch[1];
        const expression = assignmentMatch[2];
        
        // Simple evaluation of basic expressions
        let value = expression.trim();
        if (value === 'true' || value === 'false') {
          result.variables[varName] = value === 'true';
        } else if (!isNaN(Number(value))) {
          result.variables[varName] = Number(value);
        } else if (value.startsWith('"') && value.endsWith('"')) {
          // String literal
          result.variables[varName] = value.slice(1, -1);
        } else {
          // For complex expressions, we'll just store the expression
          result.variables[varName] = value;
        }
      }
    }
    
    result.content = `Executed: ${content}`;
  }

  private executeIf(element: any, result: any): void {
    // For IF statements, we need to evaluate condition and decide which path to take
    const content = element.content || '';
    result.content = `IF statement: ${content}`;
    
    // Simple condition evaluation (basic)
    if (content.includes('if')) {
      // In a real implementation, this would parse the actual condition
      // For now we'll just mark it as executed
      result.variables['condition_evaluated'] = true;
    }
  }

  private executeWhile(element: any, result: any): void {
    // While loop execution - just mark as executed for now
    const content = element.content || '';
    result.content = `WHILE loop: ${content}`;
    result.variables['loop_executed'] = true;
  }

  private executeDoWhile(element: any, result: any): void {
    // Do-while loop execution - just mark as executed for now
    const content = element.content || '';
    result.content = `DO-WHILE loop: ${content}`;
    result.variables['loop_executed'] = true;
  }

  private executeFor(element: any, result: any): void {
    // For loop execution - just mark as executed for now
    const content = element.content || '';
    result.content = `FOR loop: ${content}`;
    result.variables['loop_executed'] = true;
  }

  private executeSwitch(element: any, result: any): void {
    // Switch statement execution - just mark as executed for now
    const content = element.content || '';
    result.content = `SWITCH statement: ${content}`;
    result.variables['switch_executed'] = true;
  }

  private executeCall(element: any, result: any): void {
    // Function call execution - just mark as executed for now
    const content = element.content || '';
    result.content = `Function call: ${content}`;
    result.variables['function_called'] = true;
  }

  /**
   * Register callback for variable updates
   */
  public onUpdate(callback: (variables: Record<string, any>, step: number) => void): void {
    this.onVariableUpdateCallback = callback;
  }

  /**
   * Remove variable update callback
   */
  public offUpdate(callback: (variables: Record<string, any>, step: number) => void): void {
    if (this.onVariableUpdateCallback === callback) {
      this.onVariableUpdateCallback = null;
    }
  }

  /**
   * Register callback for stack updates
   */
  public onStackUpdate(callback: (stack: any[]) => void): void {
    this.onStackUpdateCallback = callback;
  }

  /**
   * Remove stack update callback
   */
  public offStackUpdate(callback: (stack: any[]) => void): void {
    if (this.onStackUpdateCallback === callback) {
      this.onStackUpdateCallback = null;
    }
  }

  private notifyVariableUpdate(variables: Record<string, any>, step: number): void {
    if (this.onVariableUpdateCallback) {
      this.onVariableUpdateCallback(variables, step);
    }
  }

  private notifyStackUpdate(stack: any[]): void {
    if (this.onStackUpdateCallback) {
      this.onStackUpdateCallback(stack);
    }
  }
}

export const simulationService = new SimulationService();