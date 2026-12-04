/**
 * Service for exporting diagrams and projects
 */
export class ExportService {
  /**
   * Exports the current diagram as a PNG image
   * @param diagram The diagram to export
   * @returns A Promise that resolves with the exported data
   */
  exportAsPng(diagram: any): Promise<Blob> {
    // Not implemented yet (S1)
    throw new Error('Not implemented yet (S1)');
  }

  /**
   * Exports the current project as a JSON file
   * @param project The project to export
   * @returns A Promise that resolves with the exported data
   */
  exportProjectAsJson(project: any): Promise<Blob> {
    // Not implemented yet (S4)
    throw new Error('Not implemented yet (S4)');
  }
}

export const exportService = new ExportService();