import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import ArchitectureBento from '../components/ArchitectureBento.jsx';
import FaqBento from '../components/FaqBento.jsx';

describe('DevSprint architecture', () => {
  it('renders the ordered request flow and engineering edge cases', () => {
    render(<ArchitectureBento />);

    const flow = screen.getByRole('list', { name: 'DevSprint request flow' });
    const steps = Array.from(flow.querySelectorAll('button'));
    expect(steps.map((step) => step.querySelector('strong').textContent)).toEqual([
      'React + Vite Client',
      'Same-Origin Vercel Serverless API (/api)',
      'Auth Middleware (JWT + Google OAuth)',
      'MongoDB Atlas (sprint DB)',
    ]);

    fireEvent.click(steps[3]);
    expect(steps[3]).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('status')).toHaveTextContent('Selected step: MongoDB Atlas (sprint DB)');

    for (const issue of [
      'Eliminating cross-origin CORS',
      'Shimmer skeleton loaders',
      'LocalStorage-to-cloud progress sync',
    ]) {
      expect(screen.getByRole('heading', { name: issue })).toBeInTheDocument();
    }
  });
});

describe('recruiter and client FAQ', () => {
  it('renders four accessible accordion items and toggles answers natively', () => {
    render(<FaqBento />);

    const questions = screen.getAllByText(/\?$/);
    expect(questions).toHaveLength(4);
    const firstItem = questions[0].closest('details');
    expect(firstItem.open).toBe(false);
    fireEvent.click(questions[0]);
    expect(firstItem.open).toBe(true);
    fireEvent.click(questions[0]);
    expect(firstItem.open).toBe(false);
    expect(screen.getByText(/Turnaround depends on scope/)).toBeInTheDocument();
  });
});
