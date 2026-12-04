# Structorizer - NSS Diagram Editor

A web-based Nassi-Shneiderman diagram editor with drag-and-drop functionality, code generation, and algorithm simulation.

## Features Implemented (Architecture Sprint)

This is the initial architecture sprint (S0) that implements the core foundational services and structure:

### Core Services
- **diagramService**: Manages diagram structure, element creation, and nesting
- **codeGenerationService**: Converts diagram to Java/Python code (stub implementation)
- **simulationService**: Handles algorithm execution simulation (stub implementation)
- **projectService**: Manages localStorage operations for projects (stub implementation)
- **undoRedoService**: Implements undo/redo functionality for diagram editing (stub implementation)
- **exportService**: Handles diagram export functionality (stub implementation)

### Public Components
- **DiagramCanvas**: Renders the diagram area with drag-and-drop functionality
- **ElementPalette**: Displays available elements for dragging to canvas
- **CodeView**: Shows generated code in Java and Python
- **SimulationPanel**: Handles algorithm execution simulation
- **ProjectManager**: Manages saving/loading projects
- **LanguageSelector**: Handles multi-language support

### Data Types
- **DiagramElement**: {id: string, type: string, content: string, children?: DiagramElement[]}
- **Project**: {id: string, name: string, diagram: DiagramElement[], createdAt: Date}

## Architecture

The application follows a clean architecture with:
- Services layer for business logic
- Components layer for UI elements
- Types definitions for data structures
- Internationalization support

## Running the Application

```bash
# Install dependencies
npm install

# Build the project
npm run build

# Start development server
npm run dev

# Run tests
npm test
```

## Development Guidelines

- One responsibility per module; split files that do several unrelated things.
- Configuration in one place, read from the environment; no hard-coded secrets or URLs.
- No business logic in routes, controllers or UI components: they call services.
- Unit tests mirror the source layout (src/pkg/x.py -> tests/unit/test_x.py).

## Requirements Coverage

This sprint implements the core architecture needed for all requirements:
- REQ-1: Create NS diagrams visually (core structure)
- REQ-2: Generate code from diagrams (core service)
- REQ-3: Simulate algorithm execution (core service)
- REQ-4: Save and load projects (core service)
- All non-functional requirements (architecture foundation)