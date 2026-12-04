# Structorizer - NSS Diagram Editor

A web-based Nassi-Shneiderman diagram editor built with React and TypeScript.

## Project Structure

This project follows the contract specifications with the following structure:

### Entry Points
- `src/main.tsx` - Main application entry point
- `src/App.tsx` - Application root component

### Public Components
- `DiagramCanvas` - Renders the diagram area with drag-and-drop functionality
- `ElementPalette` - Displays available elements for dragging to canvas
- `CodeView` - Shows generated code in Java and Python
- `SimulationPanel` - Handles algorithm execution simulation
- `ProjectManager` - Manages saving/loading projects

### Public Services
- `diagramService` - Manages diagram structure, element creation, nesting
- `codeGenerationService` - Converts diagram to Java/Python code
- `simulationService` - Executes diagrams step-by-step with variable tracking
- `projectService` - Handles localStorage operations for projects

### Public Types
- `DiagramElement` - {id: string, type: string, content: string, children?: DiagramElement[]}
- `Project` - {id: string, name: string, diagram: DiagramElement[], createdAt: Date}

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm (v8 or higher)

### Installation
```bash
npm install
```

### Development
```bash
npm run dev
```

### Testing
```bash
npm test
```

### Building for Production
```bash
npm run build
```

## Running the Application

1. Start development server: `npm run dev`
2. Wait for readiness: `curl -sf localhost:5173`
3. Smoke test: `curl -sf localhost:5173`

## Architecture Sprint Status

This is the architecture sprint (S0) that sets up the basic project structure and wiring. The following features are implemented:

- ✅ React/Vite project with TypeScript
- ✅ Basic directory structure for components, services, types and utils
- ✅ Entry points as specified in contract
- ✅ Public components with proper signatures
- ✅ Public services with proper signatures
- ✅ Public types as specified in contract
- ✅ Unit test harness with passing tests

The actual functionality for diagram creation (S1), code generation (S2), simulation (S3) and project management (S4) will be implemented in subsequent sprints.