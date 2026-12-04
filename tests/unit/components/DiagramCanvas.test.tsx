import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { DiagramCanvas } from '../../../src/components/DiagramCanvas';

describe('DiagramCanvas', () => {
  it('should render without crashing', () => {
    const { container } = render(<DiagramCanvas />);
    expect(container).toBeDefined();
  });

  it('should display canvas content', () => {
    const { getByText } = render(<DiagramCanvas />);
    expect(getByText('Diagram Canvas')).toBeInTheDocument();
  });
});