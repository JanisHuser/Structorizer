/**
 * Service for handling diagram export functionality
 */
export class ExportService {
  /**
   * Exports the diagram as a PNG image
   * @param diagramElement - The DOM element containing the diagram to export
   * @param filename - The name of the file to save (default: 'diagram.png')
   * @returns Promise that resolves when export is complete
   */
  static async exportDiagramAsPNG(diagramElement: HTMLElement, filename: string = 'diagram.png'): Promise<void> {
    // Check if html2canvas is available
    if (typeof window.html2canvas === 'undefined') {
      throw new Error('html2canvas library not found. Please ensure it is loaded.');
    }

    try {
      // Use html2canvas to capture the diagram element as a canvas
      const canvas = await window.html2canvas(diagramElement, { 
        backgroundColor: '#fff', 
        scale: 2,
        useCORS: true
      });
      
      // Convert canvas to blob and trigger download
      const blob = canvas.toBlob((blobData) => {
        if (blobData) {
          const url = URL.createObjectURL(blobData);
          const a = document.createElement('a');
          a.href = url;
          a.download = filename;
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          URL.revokeObjectURL(url);
        }
      }, 'image/png');
    } catch (error) {
      console.error('Export failed:', error);
      throw new Error('Failed to export diagram as PNG image');
    }
  }

  /**
   * Exports the diagram with a specific size
   * @param diagramElement - The DOM element containing the diagram to export
   * @param width - Width of the exported image
   * @param height - Height of the exported image
   * @param filename - The name of the file to save (default: 'diagram.png')
   * @returns Promise that resolves when export is complete
   */
  static async exportDiagramAsPNGWithSize(
    diagramElement: HTMLElement, 
    width: number, 
    height: number, 
    filename: string = 'diagram.png'
  ): Promise<void> {
    if (typeof window.html2canvas === 'undefined') {
      throw new Error('html2canvas library not found. Please ensure it is loaded.');
    }

    try {
      const canvas = await window.html2canvas(diagramElement, { 
        backgroundColor: '#fff', 
        scale: 2,
        useCORS: true,
        width: width,
        height: height
      });
      
      const blob = canvas.toBlob((blobData) => {
        if (blobData) {
          const url = URL.createObjectURL(blobData);
          const a = document.createElement('a');
          a.href = url;
          a.download = filename;
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          URL.revokeObjectURL(url);
        }
      }, 'image/png');
    } catch (error) {
      console.error('Export failed:', error);
      throw new Error('Failed to export diagram as PNG image with specified size');
    }
  }
}