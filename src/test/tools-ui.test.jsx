import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import ToolsBento from '../components/ToolsBento.jsx';

describe('browser tools interface', () => {
  it('formats JSON locally and announces invalid input without a network call', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch');
    render(<ToolsBento />);
    fireEvent.change(screen.getByLabelText('JSON input'), {
      target: { value: '{"name":"Sohail"}' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Format' }));

    expect(screen.getByLabelText('Output')).toHaveValue('{\n  "name": "Sohail"\n}');
    fireEvent.change(screen.getByLabelText('JSON input'), {
      target: { value: '{bad json}' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Minify' }));
    expect(screen.getByText(/Invalid JSON/)).toBeInTheDocument();
    expect(fetchSpy).not.toHaveBeenCalled();
    fetchSpy.mockRestore();
  });

  it('generates a password with the selected character sets and configured length', () => {
    render(<ToolsBento />);
    fireEvent.change(screen.getByLabelText('Length'), { target: { value: '24' } });
    fireEvent.click(screen.getByRole('button', { name: 'Generate password' }));

    const password = screen.getByLabelText('Generated password').value;
    expect(password).toHaveLength(24);
    expect(password).toMatch(/[A-Z]/);
    expect(password).toMatch(/[a-z]/);
    expect(password).toMatch(/[0-9]/);
    expect(screen.getByRole('meter', { name: /Estimated password strength/ }))
      .toHaveAttribute('aria-valuetext', 'Very strong');
  });

  it('updates word and character counts as text changes', async () => {
    render(<ToolsBento />);
    fireEvent.change(screen.getByLabelText('Text to count'), {
      target: { value: 'Build good tools. Keep them simple!' },
    });

    await waitFor(() => {
      expect(screen.getByText('6', { selector: 'dd' })).toBeInTheDocument();
      expect(screen.getByText('2', { selector: 'dd' })).toBeInTheDocument();
    });
    expect(screen.getByText('Words').nextElementSibling).toHaveTextContent('6');
    expect(screen.getByText('Sentences').nextElementSibling).toHaveTextContent('2');
  });

  it('copies the formatted JSON output when clipboard access is available', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText } });
    render(<ToolsBento />);
    fireEvent.change(screen.getByLabelText('JSON input'), {
      target: { value: '{"ok":true}' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Format' }));
    fireEvent.click(screen.getByRole('button', { name: 'Copy output' }));

    await waitFor(() => expect(writeText).toHaveBeenCalledWith('{\n  "ok": true\n}'));
    expect(screen.getByText('JSON copied.')).toBeInTheDocument();
  });

  it('copies a generated password without sending it to the network', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText } });
    const fetchSpy = vi.spyOn(globalThis, 'fetch');
    render(<ToolsBento />);
    fireEvent.click(screen.getByRole('button', { name: 'Generate password' }));
    const password = screen.getByLabelText('Generated password').value;
    fireEvent.click(screen.getByRole('button', { name: 'Copy password' }));

    await waitFor(() => expect(writeText).toHaveBeenCalledWith(password));
    expect(fetchSpy).not.toHaveBeenCalled();
    fetchSpy.mockRestore();
  });
});
