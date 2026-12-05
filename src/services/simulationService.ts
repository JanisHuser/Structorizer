/**
 * Service for simulating algorithm execution with proper state management
 */
export class SimulationService {
  private currentStep: number = -1;
  private isRunning: boolean = false;
  private isPaused: boolean = false;
  private executionStack: any[] = [];
  private variables: Record<string, any> = {};
  private steps: any[] = [];
  private onVariableUpdateCallback: ((variables: Record<string, any>, step: number) => void) | null = null;
  private onStackUpdateCallback: ((stack: any[]) => void) => void | null = null;
  private onStepChangeCallback: ((step: number, totalSteps: number) => void) | null = null;
  private onExecutionEndCallback: (() => void) | null = null;

  /**
   * Initialize simulation with diagram elements
   */
  public initialize(diagramElements: any[]): void {
    this.currentStep = -1;
    this.isRunning = false;
    this.isPaused = false;
    this.executionStack = [];
    this.variables = {};
    this.steps = this.generateSteps(diagramElements);
  }

  /**
   * Generate execution steps from diagram elements
   */
  private generateSteps(elements: any[]): any[] {
    const steps: any[] = [];
    
    const processElement = (element: any, parentStack: any[] = []) => {
      const currentStack = [...parentStack, element];
      
      // Add the element to steps
      steps.push({
        element,
        stack: [...currentStack],
        type: 'element'
      });
      
      // Process children if they exist
      if (element.children && element.children.length > 0) {
        element.children.forEach((child: any) => {
          processElement(child, currentStack);
        });
      }
    };
    
    elements.forEach(element => {
      processElement(element);
    });
    
    return steps;
  }

  /**
   * Start execution from the beginning
   */
  public start(): void {
    if (this.steps.length === 0) {
      throw new Error('No diagram to execute. Please initialize with diagram elements first.');
    }
    
    this.currentStep = -1;
    this.isRunning = true;
    this.isPaused = false;
    this.variables = {};
    this.executionStack = [];
    
    // Execute the first step
    this.next();
  }

  /**
   * Pause execution
   */
  public pause(): void {
    this.isPaused = true;
    this.isRunning = false;
  }

  /**
   * Resume execution
   */
  public resume(): void {
    if (this.currentStep >= this.steps.length - 1) {
      // If we're at the end, restart
      this.start();
    } else {
      this.isPaused = false;
      this.isRunning = true;
    }
  }

  /**
   * Stop execution completely
   */
  public stop(): void {
    this.currentStep = -1;
    this.isRunning = false;
    this.isPaused = false;
    this.executionStack = [];
    this.variables = {};
  }

  /**
   * Execute next step
   */
  public next(): boolean {
    if (!this.isRunning || this.isPaused) {
      return false;
    }
    
    if (this.currentStep >= this.steps.length - 1) {
      // End of execution
      this.isRunning = false;
      this.isPaused = false;
      this.notifyExecutionEnd();
      return false;
    }
    
    this.currentStep++;
    const step = this.steps[this.currentStep];
    
    // Execute the element
    const result = this.executeElement(step.element);
    
    // Update variables
    Object.assign(this.variables, result.variables);
    
    // Update execution stack
    this.executionStack = [...step.stack];
    
    // Notify about variable updates
    this.notifyVariableUpdate(this.variables, this.currentStep);
    
    // Notify about stack updates
    this.notifyStackUpdate(this.executionStack);
    
    // Notify about step change
    this.notifyStepChange(this.currentStep, this.steps.length);
    
    return true;
  }

  /**
   * Execute previous step
   */
  public previous(): boolean {
    if (this.currentStep <= 0) {
      return false;
    }
    
    this.currentStep--;
    const step = this.steps[this.currentStep];
    
    // Restore variables from the previous state
    // In a real implementation, we'd need to track variable states at each step
    
    // Update execution stack
    this.executionStack = [...step.stack];
    
    // Notify about variable updates
    this.notifyVariableUpdate(this.variables, this.currentStep);
    
    // Notify about stack updates
    this.notifyStackUpdate(this.executionStack);
    
    // Notify about step change
    this.notifyStepChange(this.currentStep, this.steps.length);
    
    return true;
  }

  /**
   * Execute a single element
   */
  private executeElement(element: any): any {
    const result: any = {
      content: '',
      variables: { ...this.variables },
      isWaitingForInput: false,
      isOutputOperation: false
    };
    
    switch (element.type) {
      case 'instruction':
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
        result.content = `Executed: ${element.type}`;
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

  /**
   * Register callback for step changes
   */
  public onStepChange(callback: (step: number, totalSteps: number) => void): void {
    this.onStepChangeCallback = callback;
  }

  /**
   * Remove step change callback
   */
  public offStepChange(callback: (step: number, totalSteps: number) => void): void {
    if (this.onStepChangeCallback === callback) {
      this.onStepChangeCallback = null;
    }
  }

  /**
   * Register callback for execution end
   */
  public onExecutionEnd(callback: () => void): void {
    this.onExecutionEndCallback = callback;
  }

  /**
   * Remove execution end callback
   */
  public offExecutionEnd(callback: () => void): void {
    if (this.onExecutionEndCallback === callback) {
      this.onExecutionEndCallback = null;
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

  private notifyStepChange(step: number, totalSteps: number): void {
    if (this.onStepChangeCallback) {
      this.onStepChangeCallback(step, totalSteps);
    }
  }

  private notifyExecutionEnd(): void {
    if (this.onExecutionEndCallback) {
      this.onExecutionEndCallback();
    }
  }

  /**
   * Get current execution state
   */
  public getState(): {
    isRunning: boolean;
    isPaused: boolean;
    currentStep: number;
    totalSteps: number;
    variables: Record<string, any>;
    executionStack: any[];
  } {
    return {
      isRunning: this.isRunning,
      isPaused: this.isPaused,
      currentStep: this.currentStep,
      totalSteps: this.steps.length,
      variables: { ...this.variables },
      executionStack: [...this.executionStack]
    };
  }

  /**
   * Get current step information
   */
  public getCurrentStep(): any {
    if (this.currentStep < 0 || this.currentStep >= this.steps.length) {
      return null;
    }
    return this.steps[this.currentStep];
  }

  /**
   * Check if simulation is at the end
   */
  public isAtEnd(): boolean {
    return this.currentStep >= this.steps.length - 1;
  }

  /**
   * Check if simulation is at the beginning
   */
  public isAtBeginning(): boolean {
    return this.currentStep <= 0;
  }
}

export const simulationService = new SimulationService();