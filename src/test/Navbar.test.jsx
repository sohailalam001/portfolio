import { fireEvent, render, screen, within } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import App from '../App.jsx';

describe('Navbar', () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.removeAttribute('data-theme');
    Object.defineProperty(window, 'scrollY', { configurable: true, value: 0 });
  });

  it('renders the brand, centered primary links, and right-side contact action', () => {
    render(<App />);
    const navigation = within(screen.getByRole('navigation', { name: 'Primary navigation' }));

    expect(screen.getByRole('link', { name: 'Sohail.dev home' })).toHaveAttribute(
      'href',
      '#top',
    );

    for (const [label, target] of [
      ['Work', '#work'],
      ['Services', '#services'],
      ['About', '#about'],
      ['Contact', '#contact'],
    ]) {
      expect(navigation.getByRole('link', { name: label })).toHaveAttribute(
        'href',
        target,
      );
    }

    for (const secondaryLabel of ['Architecture', 'Tools', 'FAQ', 'Stack']) {
      expect(navigation.queryByRole('link', { name: secondaryLabel })).not.toBeInTheDocument();
    }

    expect(screen.getByRole('link', { name: "Let's Talk" })).toHaveAttribute(
      'href',
      '#contact',
    );
    expect(navigation.queryByRole('button', { name: /switch to .* mode/i })).not.toBeInTheDocument();
  });

  it('includes the hidden liquid-glass refraction filter without exposing it to assistive technology', () => {
    const { container } = render(<App />);
    const definitions = container.querySelector('svg.liquid-glass-definitions');
    const filter = definitions.querySelector('filter[id^="liquid-glass-"]');

    expect(definitions).toHaveAttribute('aria-hidden', 'true');
    expect(filter).toBeInTheDocument();
    expect(filter.querySelector('feTurbulence')).not.toBeInTheDocument();
    expect(filter.querySelector('feImage')).toHaveAttribute(
      'preserveAspectRatio',
      'none',
    );
    expect(filter.querySelector('feDisplacementMap')).toHaveAttribute(
      'scale',
      '24',
    );
    expect(filter.querySelector('feDisplacementMap')).toHaveAttribute(
      'yChannelSelector',
      'G',
    );
  });

  it('subtly adjusts the glass surface after scrolling begins', () => {
    const { container } = render(<App />);
    const navbar = container.querySelector('.navbar-shell');

    expect(navbar).toHaveAttribute('data-scrolled', 'false');
    Object.defineProperty(window, 'scrollY', { configurable: true, value: 24 });
    fireEvent.scroll(window);
    expect(navbar).toHaveAttribute('data-scrolled', 'true');

    Object.defineProperty(window, 'scrollY', { configurable: true, value: 0 });
    fireEvent.scroll(window);
    expect(navbar).toHaveAttribute('data-scrolled', 'false');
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
