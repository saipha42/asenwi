import { render, screen } from '@testing-library/react';
import Portfolio from 'components/portfolio';

describe('Portfolio', () => {
  it('renders the section heading', () => {
    render(<Portfolio />);
    expect(
      screen.getByRole('heading', { name: /latest work/i })
    ).toBeInTheDocument();
  });

  it('renders a filter button for each category', () => {
    render(<Portfolio />);
    ['All', 'Website', 'Design', 'Mockup'].forEach((filter) => {
      expect(
        screen.getByRole('button', { name: filter })
      ).toBeInTheDocument();
    });
  });

  it('renders nine project cards', () => {
    render(<Portfolio />);
    for (let i = 1; i <= 9; i += 1) {
      expect(
        screen.getByText(`Project name goes here ${i}`)
      ).toBeInTheDocument();
    }
  });
});
