import React from 'react';

/**
 * Manages saving/loading projects
 */
export const ProjectManager: React.FC = () => {
  // Mock project management - in later sprints this will be connected to actual service
  return (
    <div className="project-manager">
      <h2>Project Manager</h2>
      <div className="project-controls">
        <button>Save Project</button>
        <button>Load Project</button>
        <button>New Project</button>
      </div>
      <div className="project-list">
        <h3>Saved Projects:</h3>
        <ul>
          <li>Project 1</li>
          <li>Project 2</li>
          <li>Project 3</li>
        </ul>
      </div>
    </div>
  );
};