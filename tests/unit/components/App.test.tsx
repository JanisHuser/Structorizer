import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import App from '../../../src/App';

describe('App', () => {
  it('should render without crashing', () => {
    const { container } = render(<App />);
    expect(container).toBeDefined();
  });

  it('should contain all main components', () => {
    const { getByTestId } = render(<App />);
    
    // Check that all main components are present
    expect(getByTestId('element-palette')).toBeInTheDocument();
    expect(getByTestId('diagram-canvas')).toBeInTheDocument();
    expect(getByTestId('code-view')).toBeInTheDocument();
    expect(getByTestId('simulation-panel')).toBeInTheDocument();
    expect(getByTestId('project-manager')).toBeInTheDocument();
  });
});