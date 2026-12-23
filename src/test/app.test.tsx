import { useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import App from '../App';
import { OtpInput } from '../components/ui/Otpinput';
import { ThemeProvider } from '../theme/ThemeProvider';

const renderAt = (path: string) =>
  render(
    <ThemeProvider>
      <MemoryRouter initialEntries={[path]}><App /></MemoryRouter>
    </ThemeProvider>,
  );

function Harness() {
  const [v, setV] = useState('');
  return <><OtpInput value={v} onChange={setV} /><output>{v}</output></>;
}

describe('landing page', () => {
  it('shows the headline and a working theme toggle', async () => {
    renderAt('/');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Trusted care\s*that feels closer\./);
    const toggle = screen.getAllByRole('button', { name: /switch to (dark|light) theme/i })[0];
    const before = document.documentElement.dataset.theme;
    await userEvent.click(toggle);
    expect(document.documentElement.dataset.theme).not.toBe(before);
  });
  it('hides the approved-caregiver count until it is real', () => {
    renderAt('/');
    expect(screen.queryByText(/approved caregivers/i)).not.toBeInTheDocument();
  });
  it('asks for a full phone number before joining the waitlist', async () => {
    renderAt('/');
    const form = screen.getAllByRole('button', { name: /join the waitlist/i }).find((b) => b.getAttribute('type') === 'submit')!;
    await userEvent.click(form);
    expect(await screen.findByText('Enter your full phone number.')).toBeInTheDocument();
  });
});

describe('six-digit code input', () => {
  it('moves forward as you type and accepts a pasted code', async () => {
    render(<Harness />);
    const boxes = screen.getAllByRole('textbox');
    expect(boxes).toHaveLength(6);
    await userEvent.type(boxes[0], '12');
    expect(screen.getByRole('status')).toHaveTextContent('12');
    await userEvent.click(boxes[0]);
    await userEvent.paste('987654');
    expect(screen.getByRole('status')).toHaveTextContent('987654');
  });
});

describe('sign-in', () => {
  it('goes through the three steps in demo mode', async () => {
    renderAt('/login');
    await userEvent.type(screen.getByLabelText('Phone number'), '8012345678');
    await userEvent.click(screen.getByRole('button', { name: 'Send code' }));
    expect(await screen.findByRole('heading', { name: 'Enter the code' })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Verify' }));
    expect(await screen.findByText('Enter all six digits.')).toBeInTheDocument();
    await userEvent.click(screen.getByLabelText('Digit 1 of 6'));
    await userEvent.paste('123456');
    await userEvent.click(screen.getByRole('button', { name: 'Verify' }));
    expect(await screen.findByRole('heading', { name: 'How will you use CareConnect?' })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('radio', { name: /need care for my family/i }));
    await userEvent.click(screen.getByRole('button', { name: 'Finish' }));
    expect(await screen.findByText('Family app')).toBeInTheDocument();
  });
});