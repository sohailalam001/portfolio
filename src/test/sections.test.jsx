import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import AboutBento from '../components/AboutBento.jsx';
import Footer from '../components/Footer.jsx';
import ServicesBento from '../components/ServicesBento.jsx';
import StackBento from '../components/StackBento.jsx';

describe('portfolio sections', () => {
  it('renders services and categorized skill groups without rating bars', () => {
    render(
      <>
        <ServicesBento />
        <StackBento />
      </>,
    );

    for (const service of [
      'Full-Stack Web Applications',
      'Modern Frontend & UI Engineering',
      'REST API & Database Architecture',
    ]) {
      expect(screen.getByRole('heading', { name: service })).toBeInTheDocument();
    }
    for (const category of ['Frontend', 'Backend', 'Database & Cloud', 'Testing & Tools']) {
      expect(screen.getByRole('heading', { name: category })).toBeInTheDocument();
    }
    expect(document.querySelector('[role="progressbar"]')).toBeNull();
  });

  it('renders the about section and semantic footer landmark', () => {
    render(
      <>
        <AboutBento />
        <Footer />
      </>,
    );

    expect(screen.getByRole('region', { name: 'Frontend, backend, and the work between them.' })).toBeInTheDocument();
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /GitHub/ })).toHaveAttribute(
      'rel',
      'noopener noreferrer',
    );
  });
});
