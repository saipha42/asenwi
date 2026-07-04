import { render, screen } from '@testing-library/react';
import Footer from 'components/footer';

describe('Footer', () => {
  it('renders as a contentinfo landmark', () => {
    const { container } = render(<Footer />);
    expect(container.querySelector('footer')).toBeInTheDocument();
    expect(container.querySelector('#section-contact')).toBeInTheDocument();
  });

  it('renders the contact details', () => {
    render(<Footer />);
    expect(screen.getByText('+1 728365413')).toBeInTheDocument();
    expect(screen.getByText('info@company.com')).toBeInTheDocument();
    expect(screen.getByText('New York, USA')).toBeInTheDocument();
  });

  it('renders the footer column headings', () => {
    render(<Footer />);
    ['Company name', 'Products', 'useful links', 'Contact'].forEach((h) => {
      expect(
        screen.getByRole('heading', { name: h })
      ).toBeInTheDocument();
    });
  });
});
