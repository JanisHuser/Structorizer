# Contract

Stack: react-vite

Setup: `npm install && npm run build`

Test: `npm test`

Run: start `npm run dev` · ready `curl -sf localhost:5173` · smoke `curl -sf localhost:5173`

Structure preset: react-vite

STRUCTORIZER - NSS DIAGRAM EDITOR

ENTRY POINTS:
- Main application entry: src/main.tsx
- Application root component: src/App.tsx

PUBLIC COMPONENTS:
- DiagramCanvas: Renders the diagram area with drag-and-drop functionality
- ElementPalette: Displays available elements for dragging to canvas
- CodeView: Shows generated code in Java and Python
- SimulationPanel: Handles algorithm execution simulation
- ProjectManager: Manages saving/loading projects

PUBLIC SERVICES:
- diagramService: Manages diagram structure, element creation, nesting
- codeGenerationService: Converts diagram to Java/Python code
- simulationService: Executes diagrams step-by-step with variable tracking
- projectService: Handles localStorage operations for projects

PUBLIC TYPES:
- DiagramElement: {id: string, type: string, content: string, children?: DiagramElement[]}
- Project: {id: string, name: string, diagram: DiagramElement[], createdAt: Date}

HTTP ENDPOINTS (none - client-side only):
- None - all operations handled client-side

CLI COMMANDS (none - web app):
- None - this is a browser-based application

DATA FORMATS:
- Element types: 'while', 'doWhile', 'for', 'if', 'switch', 'instruction', 'call'
- Diagram structure: nested array of DiagramElement objects
- Project format: JSON with id, name, diagram, createdAt fields
- Code generation output: Java and Python source code strings

RUNNING THE APPLICATION:
1. Start development server: npm run dev
2. Wait for readiness: curl -sf localhost:5173
3. Smoke test: curl -sf localhost:5173

APPLICATION FEATURES:
1. Visual diagram creation with drag-and-drop from palette to canvas
2. Code generation in Java and Python from diagrams
3. Algorithm simulation with variable tracking and step-through execution
4. Local storage for saving/loading projects
5. Multi-language support (English, German, French, Italian)
6. Export as PNG image functionality
