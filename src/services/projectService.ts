/**
 * Service for handling localStorage operations for projects
 */
export class ProjectService {
  /**
   * Saves a project to localStorage
   */
  saveProject(project: Project): Promise<void> {
    // Not implemented yet (S4)
    throw new Error('Not implemented yet (S4)');
  }

  /**
   * Loads a project from localStorage
   */
  loadProject(projectId: string): Promise<Project | null> {
    // Not implemented yet (S4)
    throw new Error('Not implemented yet (S4)');
  }

  /**
   * Lists all saved projects
   */
  listProjects(): Promise<Project[]> {
    // Not implemented yet (S4)
    throw new Error('Not implemented yet (S4)');
  }
}

export const projectService = new ProjectService();