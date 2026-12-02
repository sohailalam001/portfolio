import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import App from '../App.jsx';

describe('fixed portfolio color theme', () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.removeAttribute('data-theme');
  });

  it('ignores saved and operating system dark mode preferences', () => {
    window.localStorage.setItem('sohail-portfolio-theme', 'dark');
    window.matchMedia = () => ({ matches: true });

    render(<App />);

    expect(document.documentElement).not.toHaveAttribute('data-theme');
    expect(screen.queryByRole('button', { name: /switch to .* mode/i })).not.toBeInTheDocument();
  });
});
