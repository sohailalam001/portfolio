import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from '../App.jsx';

describe('application scaffold', () => {
  it('renders the root application content', () => {
    render(<App />);

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'I build web experiences from interface to server.',
      }),
    ).toBeInTheDocument();
    expect(screen.getAllByText('Full-Stack Web Developer').length).toBeGreaterThan(0);
  });
});
