import { render, screen } from '@testing-library/react';
import MobileNavBar from 'components/mobileNavbar';

describe('MobileNavBar', () => {
  it('renders every navigation link with the correct anchor', () => {
    render(<MobileNavBar />);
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
});
