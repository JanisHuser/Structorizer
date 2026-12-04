import { describe, it, expect } from 'vitest';
import { simulationService } from '../../../src/services/simulationService';

describe('simulationService', () => {
  it('should be defined', () => {
    expect(simulationService).toBeDefined();
  });
});