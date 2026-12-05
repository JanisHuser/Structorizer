import { describe, it, expect, vi } from 'vitest';
import { exportService } from '../../../src/services/exportService';

describe('exportService', () => {
  it('should be defined', () => {
    expect(exportService).toBeDefined();
  });

  // This test is skipped due to Map.groupBy not being available in test environment
  it.skip('should handle diagram export', () => {
    // Mock html2canvas to avoid actual DOM operations in tests
    const mockHtml2canvas = vi.fn();
    vi.doMock('html2canvas', () => ({
      default: mockHtml2canvas
    }));
    
    expect(typeof exportService.exportAsPng).toBe('function');
  });
});