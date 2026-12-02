import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import ContactBento from '../components/ContactBento.jsx';

function fillRequiredFields() {
  fireEvent.change(screen.getByLabelText('Name'), { target: { value: 'Ada Lovelace' } });
  fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'ada@example.com' } });
  fireEvent.change(screen.getByLabelText('Inquiry Type'), {
    target: { value: 'Collaboration' },
  });
  fireEvent.change(screen.getByLabelText('Message'), {
    target: { value: 'I would like to discuss a project.' },
  });
}

describe('contact form', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.useRealTimers();
  });

  it('validates required fields before making a request', async () => {
    render(<ContactBento />);
    fireEvent.click(screen.getByRole('button', { name: 'Send message' }));

    expect(await screen.findByText('Please correct the highlighted fields.')).toBeInTheDocument();
    expect(document.getElementById('name-error')).toHaveTextContent('Enter your name.');
    expect(document.getElementById('email-error')).toHaveTextContent('Enter a valid email address.');
    expect(document.getElementById('inquiryType-error')).toHaveTextContent('Choose an inquiry type.');
    expect(document.getElementById('message-error')).toHaveTextContent('Add a short message.');
    expect(fetch).not.toHaveBeenCalled();
  });

  it('blocks honeypot submissions in the browser', async () => {
    render(<ContactBento />);
    fillRequiredFields();
    fireEvent.change(document.getElementById('contact-website'), {
      target: { value: 'spam.example' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Send message' }));

    expect(await screen.findByText('Thanks. Your message could not be sent.')).toBeInTheDocument();
    expect(fetch).not.toHaveBeenCalled();
  });

  it('shows successful feedback and starts a client cooldown', async () => {
    fetch.mockResolvedValue({ ok: true, status: 200, headers: new Headers() });
    render(<ContactBento />);
    fillRequiredFields();
    fireEvent.click(screen.getByRole('button', { name: 'Send message' }));

    expect(await screen.findByText('Message sent. Thank you for reaching out.')).toBeInTheDocument();
    expect(fetch).toHaveBeenCalledWith('/api/contact', expect.objectContaining({ method: 'POST' }));
    expect(screen.getByRole('button', { name: 'Try again in 30s' })).toBeDisabled();
  });

  it('honors the server rate-limit response and cooldown', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    fetch.mockResolvedValue({
      ok: false,
      status: 429,
      headers: new Headers({ 'Retry-After': '4' }),
    });
    render(<ContactBento />);
    fillRequiredFields();
    fireEvent.click(screen.getByRole('button', { name: 'Send message' }));

    await waitFor(() => expect(screen.getByRole('button', { name: 'Try again in 4s' })).toBeDisabled());
    expect(screen.getByText('Please wait 4 seconds before trying again.')).toBeInTheDocument();
    await vi.advanceTimersByTimeAsync(4_000);
    expect(screen.getByRole('button', { name: 'Send message' })).toBeEnabled();
  });

  it('copies the public contact email with accessible feedback', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText },
    });
    render(<ContactBento />);

    fireEvent.click(screen.getByRole('button', { name: 'Copy email' }));

    await waitFor(() => expect(writeText).toHaveBeenCalledWith('sohailaalam9310@gmail.com'));
    expect(await screen.findByText('Email copied.')).toBeInTheDocument();
  });

  it('announces when clipboard access is unavailable', async () => {
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText: vi.fn().mockRejectedValue(new Error('clipboard unavailable')) },
    });
    render(<ContactBento />);

    fireEvent.click(screen.getByRole('button', { name: 'Copy email' }));

    expect(await screen.findByText('Copy unavailable. Select the email address to copy it.'))
      .toBeInTheDocument();
  });
});
