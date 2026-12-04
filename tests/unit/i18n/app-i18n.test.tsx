import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from '../../src/App';

describe('App i18n', () => {
  it('should render with default English language', () => {
    render(<App />);
    // Check that basic UI elements are present
    expect(screen.getByText('File')).toBeInTheDocument();
    expect(screen.getByText('New Project')).toBeInTheDocument();
  });
});