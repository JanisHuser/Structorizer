# Structorizer — Requirements



# User stories

## US-1: Create NS diagrams visually
*must · 3 points · ready*

US-1 Create NS diagrams visually: As a user, I want to create Nassi-Shneiderman diagrams using drag-and-drop elements, so that I can design algorithms in a visual, structured way.
  As a user, I want to create Nassi-Shneiderman diagrams using drag-and-drop elements, so that I can design algorithms in a visual, structured way.
  Requirements: REQ-1
  Edge cases:
    - Elements should be draggable from the palette to the diagram area
    - Different element types (loops, decisions, instructions) should be available
    - Diagram should support nesting of elements

## US-2: Generate code from diagrams
*must · 5 points · ready*

US-2 Generate code from diagrams: As a user, I want to export generated code in Java and Python from my diagrams, so that I can implement my algorithms in actual programming languages.
  As a user, I want to export generated code in Java and Python from my diagrams, so that I can implement my algorithms in actual programming languages.
  Requirements: REQ-2
  Edge cases:
    - Code generation should support all element types used in diagrams
    - Generated code should be syntactically correct
    - Different programming languages should be supported

## US-3: Simulate algorithm execution
*must · 8 points · ready*

US-3 Simulate algorithm execution: As a user, I want to run and step through my diagrams to see how they execute, so that I can understand the flow of my algorithms and debug them.
  As a user, I want to run and step through my diagrams to see how they execute, so that I can understand the flow of my algorithms and debug them.
  Requirements: REQ-3
  Edge cases:
    - Simulation should handle input/output operations
    - Variables should be tracked during execution
    - User should be able to pause, resume, and step through execution

## US-4: Save and load projects
*must · 3 points · ready*

US-4 Save and load projects: As a user, I want to save my diagram projects locally and load them later, so that I don't lose my work when I close the browser or refresh the page.
  As a user, I want to save my diagram projects locally and load them later, so that I don't lose my work when I close the browser or refresh the page.
  Requirements: REQ-4
  Edge cases:
    - Projects should be stored in browser's local storage
    - User should be able to create multiple projects
    - Loading should preserve all diagram elements and structure

# Requirements

## REQ-1: Create NS diagrams visually
*functional · must · automated · ✅ verified*

Users can create Nassi-Shneiderman diagrams using drag-and-drop elements from a palette to the diagram canvas.

Part of: US-1

**Acceptance criteria**
- User can drag elements from the left palette to the diagram canvas
- Elements appear in the correct position on the canvas
- Multiple element types are supported (while, do-while, for, if, switch, instruction, call)
- Nested elements can be created by placing elements inside other elements

Check: `node --test .loopsmith/acceptance/req_1.test.mjs`

## REQ-2: Generate code from diagrams
*functional · must · automated · ✅ verified*

Users can export generated code in Java and Python from their diagrams.

Part of: US-2

**Acceptance criteria**
- User can select 'Generate Code' option from menu
- Java code is generated and displayed in a code view panel
- Python code is generated and displayed in a code view panel
- Generated code matches the structure of the diagram elements
- Generated code compiles/interprets without syntax errors

Check: `cd /workspace && node --test .loopsmith/acceptance/req_2.test.mjs`

## REQ-3: Simulate algorithm execution
*functional · must · automated · ⏳ not verified*

Users can run and step through diagrams to see how they execute with variable tracking.

Part of: US-3

**Acceptance criteria**
- User can click 'Run' button to start simulation
- Execution steps through diagram elements one by one
- Variables are displayed and updated during execution
- User can pause/resume execution at any point
- User can step backward through execution steps
- Input prompts appear when code requires user input

Check: `node --test .loopsmith/acceptance/req_3.test.mjs`

## REQ-4: Save and load projects
*functional · must · automated · ⏳ not verified*

Users can save diagram projects locally and load them later.

Part of: US-4

**Acceptance criteria**
- User can save current project using 'Save' button
- Project is stored in browser's localStorage
- User can load previously saved projects from menu
- Loaded projects maintain all diagram elements and structure
- Multiple projects can be saved and loaded independently

## REQ-5: Browser Compatibility
*non-functional · must · automated · ⏳ not verified*

The application must run in modern web browsers including Chrome, Firefox, Safari, and Edge.

**Acceptance criteria**
- Application loads and functions correctly in Chrome 80+
- Application loads and functions correctly in Firefox 75+
- Application loads and functions correctly in Safari 13+
- Application loads and functions correctly in Edge 80+
- No browser-specific code or dependencies

## REQ-6: Client-Side Only Operation
*non-functional · must · automated · ⏳ not verified*

The application must run entirely in the browser with no server-side dependencies.

**Acceptance criteria**
- No network requests are made for core functionality
- All data is stored in browser's localStorage
- Application works offline after initial load
- No external libraries or services required for basic operation

## REQ-7: Multi-Language Support
*non-functional · should · automated · ⏳ not verified*

The application must support multiple languages including German, English, French, and Italian.

**Acceptance criteria**
- User can switch between supported languages using language selector
- All UI elements are translated to the selected language
- Language preference is saved between sessions
- Default language is English

## REQ-8: Code Generation Quality
*non-functional · must · automated · ⏳ not verified*

Generated code must be syntactically correct and follow standard programming conventions.

**Acceptance criteria**
- Generated Java code compiles without syntax errors
- Generated Python code interprets without syntax errors
- Generated code follows standard formatting conventions for each language
- Generated code includes appropriate variable declarations and structure matching the diagram

## REQ-9: Simulation Accuracy
*non-functional · must · automated · ⏳ not verified*

The simulation must accurately reflect the execution flow of the diagram.

**Acceptance criteria**
- Simulation follows the logical flow of the diagram elements
- Variables are properly updated during execution
- Input/output operations work as expected in the simulated environment
- Loop and conditional structures execute correctly
- Execution stops at appropriate points (end of program, errors)

## REQ-10: Performance Requirements
*non-functional · should · automated · ⏳ not verified*

The application must maintain responsive UI during normal operation.

**Acceptance criteria**
- Diagram creation and editing is responsive (less than 100ms delay)
- Code generation completes within 500ms for typical diagrams
- Simulation runs at 30+ FPS during execution
- Memory usage remains stable during extended use

## REQ-11: Data Persistence
*non-functional · must · automated · ⏳ not verified*

User projects must be reliably stored and retrieved from browser storage.

**Acceptance criteria**
- Projects are saved to localStorage automatically after editing
- Projects can be loaded successfully after browser restart
- Data integrity is maintained during save/load operations
- User can have multiple projects simultaneously

## REQ-12: Security Requirements
*non-functional · must · review · ⏳ not verified*

The application must not expose user data or allow malicious code execution.

**Acceptance criteria**
- No external network requests are made
- No code execution outside of controlled simulation environment
- User data is not transmitted to any external servers
- Generated code does not include malicious content

## REQ-13: Export Functionality
*non-functional · should · automated · ⏳ not verified*

Users should be able to export diagrams as images.

**Acceptance criteria**
- User can export diagram as PNG image
- Exported image maintains diagram quality and layout
- Export functionality works for diagrams of various sizes
- Exported images are saved in user's download folder

## REQ-14: Undo/Redo Functionality
*non-functional · should · automated · ⏳ not verified*

The application must support undo and redo operations for diagram editing.

**Acceptance criteria**
- User can undo last 50 editing actions
- User can redo previously undone actions
- Undo/redo works across all diagram elements and modifications
- Undo/redo state is preserved during save/load operations
