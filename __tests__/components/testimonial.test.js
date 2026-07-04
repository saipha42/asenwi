import { render, screen } from '@testing-library/react';
import Testimonial from 'components/testimonial';

jest.mock('components/dyanmic-import', () => ({
  __esModule: true,
  default: () => null,
  Collapse: () => null,
}));

describe('Testimonial', () => {
  const testimos = [
    { name: 'Alice', position: 'CEO', review: 'Fantastic service' },
    { name: 'Bob', position: 'CTO', review: 'Highly recommend' },
  ];

  it('renders the section heading', () => {
    render(<Testimonial testimos={JSON.stringify(testimos)} />);
    expect(
      screen.getByRole('heading', { name: /reviews & feedback/i })
    ).toBeInTheDocument();
  });

  it('renders a card for each parsed testimonial', () => {
    render(<Testimonial testimos={JSON.stringify(testimos)} />);
    expect(screen.getByText('Alice')).toBeInTheDocument();
    expect(screen.getByText('Bob')).toBeInTheDocument();
    expect(screen.getByText(/Fantastic service/)).toBeInTheDocument();
    expect(screen.getByText(/Highly recommend/)).toBeInTheDocument();
  });

  it('marks the first testimonial as the active carousel item', () => {
    const { container } = render(
      <Testimonial testimos={JSON.stringify(testimos)} />
    );
    const items = container.querySelectorAll('.carousel-item');
    expect(items).toHaveLength(2);
    expect(items[0]).toHaveClass('active');
    expect(items[1]).not.toHaveClass('active');
  });

  it('renders no cards when the testimonials list is empty', () => {
    const { container } = render(<Testimonial testimos={JSON.stringify([])} />);
    expect(container.querySelectorAll('.carousel-item')).toHaveLength(0);
  });
});
