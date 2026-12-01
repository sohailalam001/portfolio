import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import HeroBento from '../components/HeroBento.jsx';
import ProjectsBento from '../components/ProjectsBento.jsx';

describe('portfolio showcase', () => {
  it('renders the verified profile, availability, and calls to action', () => {
    render(<HeroBento />);

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'I build web experiences from interface to server.',
      }),
    ).toBeInTheDocument();
    expect(screen.getAllByText('Full-Stack Web Developer')).toHaveLength(2);
    expect(screen.getByText('Ghaziabad, India')).toBeInTheDocument();
    expect(
      screen.getByText('Available for Internships, Full-Time & Freelance'),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Explore Projects' })).toHaveAttribute(
      'href',
      '#work',
    );
    expect(screen.getByRole('link', { name: 'Download Resume' })).toHaveAttribute(
      'href',
      '/resume.pdf',
    );
    expect(screen.getByRole('link', { name: /GitHub/ })).toHaveAttribute(
      'rel',
      'noopener noreferrer',
    );
    expect(screen.queryByRole('link', { name: 'LinkedIn' })).not.toBeInTheDocument();
  });

  it('spotlights DevSprint with its verified stack and engineering highlights', () => {
    render(<ProjectsBento />);

    expect(screen.getByRole('heading', { name: 'DevSprint' })).toBeInTheDocument();
    expect(screen.getByRole('img', {
      name: 'DevSprint homepage with course paths and a learning dashboard preview.',
    })).toHaveAttribute('src', '/images/devsprint-home.webp');
    expect(screen.getByRole('link', { name: 'Open DevSprint live website' })).toHaveAttribute(
      'rel',
      'noopener noreferrer',
    );
    for (const detail of [
      'React',
      'Vite',
      'Node.js',
      'Express',
      'MongoDB Atlas',
      'Google OAuth authentication',
      'Same-origin serverless API',
      'Shimmer skeleton loaders',
    ]) {
      expect(screen.getAllByText(detail).length).toBeGreaterThan(0);
    }

    expect(screen.getByRole('link', { name: /Visit project/ })).toHaveAttribute(
      'href',
      'https://devsprintcode.vercel.app/',
    );
    expect(screen.getByRole('link', { name: /Visit project/ })).toHaveAttribute(
      'rel',
      'noopener noreferrer',
    );
    expect(screen.getAllByRole('article')).toHaveLength(1);
  });
});
