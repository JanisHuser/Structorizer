import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from '../../src/App';

describe('App', () => {
  it('should render the app with default English language', () => {
    render(<App />);
    
    // Check that basic UI elements are rendered
    expect(screen.getByText('Structorizer - NSS Diagram Editor')).toBeInTheDocument();
    expect(screen.getByText('Diagram')).toBeInTheDocument();
    expect(screen.getByText('Code')).toBeInTheDocument();
    expect(screen.getByText('Simulation')).toBeInTheDocument();
    expect(screen.getByText('Projects')).toBeInTheDocument();
  });
});