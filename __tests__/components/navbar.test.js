import { render, screen } from '@testing-library/react';
import Navbar from 'components/navbar';

describe('Navbar', () => {
  it('renders the brand name', () => {
    render(<Navbar />);
    expect(screen.getByText('Asenwi')).toBeInTheDocument();
  });

  it('renders every navigation link with the correct anchor', () => {
    render(<Navbar />);
    const links = {
      Home: '#section-home',
      Services: '#section-service',
      Testimonials: '#section-testimonial',
      Faq: '#section-faq',
      Portfolio: '#section-portfolio',
      Contact: '#section-contact',
    };
    Object.entries(links).forEach(([name, href]) => {
      expect(screen.getByRole('link', { name })).toHaveAttribute('href', href);
    });
  });

  it('renders the phone call-to-action button', () => {
    render(<Navbar />);
    expect(
      screen.getByRole('button', { name: /\+959 696369146/ })
    ).toBeInTheDocument();
  });
});
