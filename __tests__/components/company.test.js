import { render, screen } from '@testing-library/react';
import Company from 'components/company';

describe('Company', () => {
  it('renders the trust heading', () => {
    render(<Company />);
    expect(
      screen.getByRole('heading', { name: /trusted by campanies like/i })
    ).toBeInTheDocument();
  });

  it('renders six company logo images', () => {
    render(<Company />);
    expect(screen.getAllByAltText('Comapny imaage')).toHaveLength(6);
  });
});
