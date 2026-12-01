import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import App from '../App.jsx';

describe('Navbar', () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.removeAttribute('data-theme');
  });

  it('renders the brand, section links, and Hire Me action', () => {
    render(<App />);

    expect(screen.getByRole('link', { name: 'Sohail.dev home' })).toHaveAttribute(
      'href',
      '#top',
    );

    for (const [label, target] of [
      ['Work', '#work'],
      ['Architecture', '#architecture'],
      ['Services', '#services'],
      ['Stack', '#stack'],
      ['Tools', '#tools'],
      ['About', '#about'],
      ['FAQ', '#faq'],
      ['Contact', '#contact'],
    ]) {
      expect(screen.getByRole('link', { name: label })).toHaveAttribute(
        'href',
        target,
      );
    }

    expect(screen.getByRole('link', { name: 'Hire Me' })).toHaveAttribute(
      'href',
      '#contact',
    );
  });

  it('opens the mobile navigation and closes it after choosing a section', () => {
    render(<App />);
    const menuButton = screen.getByRole('button', { name: 'Open navigation menu' });

    fireEvent.click(menuButton);
    expect(menuButton).toHaveAttribute('aria-expanded', 'true');

    fireEvent.click(screen.getByRole('link', { name: 'About' }));
    expect(menuButton).toHaveAttribute('aria-expanded', 'false');
  });

  it('closes the mobile navigation with Escape and restores focus', () => {
    render(<App />);
    const menuButton = screen.getByRole('button', { name: 'Open navigation menu' });

    fireEvent.click(menuButton);
    fireEvent.keyDown(screen.getByRole('navigation'), { key: 'Escape' });

    expect(screen.getByRole('button', { name: 'Open navigation menu' })).toHaveFocus();
    expect(screen.getByRole('button', { name: 'Open navigation menu' })).toHaveAttribute(
      'aria-expanded',
      'false',
    );
  });
});
