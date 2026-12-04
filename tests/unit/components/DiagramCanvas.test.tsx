import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { DiagramCanvas } from '../../src/components/DiagramCanvas';

describe('DiagramCanvas', () => {
  it('renders without crashing', () => {
    render(<DiagramCanvas />);
    expect(screen.getByText('Diagram Canvas')).toBeInTheDocument();
  });

  it('contains an export button', () => {
    render(<DiagramCanvas />);
    const exportButton = screen.getByRole('button', { name: 'Export as PNG' });
    expect(exportButton).toBeInTheDocument();
  });
});