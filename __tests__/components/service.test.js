import { render, screen } from '@testing-library/react';
import Service from 'components/service';

describe('Service', () => {
  it('renders the section heading and section id', () => {
    const { container } = render(<Service />);
    expect(
      screen.getByRole('heading', { name: 'Our Services' })
    ).toBeInTheDocument();
    expect(container.querySelector('#section-service')).toBeInTheDocument();
  });

  it('renders each service title', () => {
    render(<Service />);
    ['Marketing', 'Web Development', 'Cloud Hosting'].forEach((title) => {
      expect(
        screen.getByRole('heading', { name: title })
      ).toBeInTheDocument();
    });
  });

  it('renders a "Learn more" button per service', () => {
    render(<Service />);
    expect(
      screen.getAllByRole('button', { name: /learn more/i })
    ).toHaveLength(3);
  });
});
