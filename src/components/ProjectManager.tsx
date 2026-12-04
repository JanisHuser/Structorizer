import React, { useState } from 'react';

interface Project {
  id: string;
  name: string;
  createdAt: Date;
}

interface ProjectManagerProps {
  projects?: Project[];
  onSave?: () => void;
  onLoad?: (projectId: string) => void;
  onDelete?: (projectId: string) => void;
}

export const ProjectManager: React.FC<ProjectManagerProps> = ({ 
  projects = [], 
  onSave, 
  onLoad, 
  onDelete 
}) => {
  const [newProjectName, setNewProjectName] = useState('');

  const handleSave = () => {
    if (onSave) onSave();
  };

  const handleLoad = (projectId: string) => {
    if (onLoad) onLoad(projectId);
  };

  const handleDelete = (projectId: string) => {
    if (onDelete) onDelete(projectId);
  };

  const handleCreateNewProject = () => {
    if (newProjectName.trim()) {
      // In a real implementation, this would create a new project
      setNewProjectName('');
    }
  };

  return (
    <div className="project-manager">
      <h2>Projects</h2>
      
      <div className="project-controls">
        <input
          type="text"
          value={newProjectName}
          onChange={(e) => setNewProjectName(e.target.value)}
          placeholder="New project name"
        />
        <button onClick={handleCreateNewProject}>
          Create New
        </button>
        <button onClick={handleSave}>
          Save Current
        </button>
      </div>

      <div className="project-list">
        <h3>Saved Projects</h3>
        {projects.length > 0 ? (
          <ul>
            {projects.map((project) => (
              <li key={project.id} className="project-item">
                <span>{project.name}</span>
                <div className="project-actions">
                  <button onClick={() => handleLoad(project.id)}>
                    Load
                  </button>
                  <button onClick={() => handleDelete(project.id)}>
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p>No projects saved yet.</p>
        )}
      </div>
    </div>
  );
};

export default ProjectManager;