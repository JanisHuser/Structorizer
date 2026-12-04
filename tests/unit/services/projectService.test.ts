import { describe, it, expect } from 'vitest';
import { projectService } from '../../../src/services/projectService';

describe('projectService', () => {
  it('should be defined', () => {
    expect(projectService).toBeDefined();
  });
});