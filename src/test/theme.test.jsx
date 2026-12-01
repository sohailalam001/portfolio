import { fireEvent, render } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import App from '../App.jsx';

describe('theme engine', () => {
  beforeEach(() => {
    vi.unstubAllGlobals();
    window.localStorage.clear();
    document.documentElement.removeAttribute('data-theme');
    vi.restoreAllMocks();
  });

  it('uses the operating system theme when no preference is saved', () => {
    vi.stubGlobal('matchMedia', vi.fn(() => ({ matches: true })));

    render(<App />);

    expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
    expect(document.querySelector('.navbar-desktop-theme')).toHaveAttribute(
      'aria-label',
      'Switch to light mode',
    );
    expect(document.querySelector('.navbar-desktop-theme')).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    expect(document.querySelector('.navbar-desktop-theme svg')).toHaveAttribute(
      'data-icon',
      'lightbulb',
    );
  });

  it('switches themes and persists the chosen mode across remounts', () => {
    const firstRender = render(<App />);

    expect(document.documentElement).toHaveAttribute('data-theme', 'light');
    fireEvent.click(document.querySelector('.navbar-desktop-theme'));
    expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
    expect(window.localStorage.getItem('sohail-portfolio-theme')).toBe('dark');

    firstRender.unmount();
    render(<App />);

    expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
    expect(document.querySelector('.navbar-desktop-theme')).toHaveAttribute(
      'aria-label',
      'Switch to light mode',
    );
    expect(document.querySelector('.navbar-desktop-theme')).toHaveAttribute(
      'aria-pressed',
      'true',
    );
  });

  it('falls back safely when localStorage is unavailable', () => {
    vi.spyOn(window.localStorage, 'getItem').mockImplementation(() => {
      throw new Error('Storage unavailable');
    });
    vi.spyOn(window.localStorage, 'setItem').mockImplementation(() => {
      throw new Error('Storage unavailable');
    });

    render(<App />);

    fireEvent.click(document.querySelector('.navbar-desktop-theme'));
    expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
  });
});
