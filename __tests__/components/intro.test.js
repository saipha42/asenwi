import { render, screen } from '@testing-library/react';
import Intro from 'components/intro';

describe('Intro', () => {
  it('renders the welcome headline and section id', () => {
    const { container } = render(<Intro />);
    expect(screen.getByText(/welcome to asenwi/i)).toBeInTheDocument();
    expect(container.querySelector('#section-home')).toBeInTheDocument();
  });

  it('renders the call-to-action button', () => {
    render(<Intro />);
    expect(
      screen.getByRole('button', { name: /get in touch/i })
    ).toBeInTheDocument();
  });
});
