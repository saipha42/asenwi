import { render, screen } from '@testing-library/react';
import Faq from 'components/faq';

jest.mock('components/dyanmic-import', () => ({
  __esModule: true,
  default: () => null,
  Collapse: () => null,
}));

describe('Faq', () => {
  it('renders the FAQ heading', () => {
    render(<Faq />);
    expect(screen.getByRole('heading', { name: /faq/i })).toBeInTheDocument();
  });

  it('renders one accordion button per question', () => {
    render(<Faq />);
    const questions = [
      'What are the main features',
      'DO I have to pay after trail?',
      'How can I get started after trail?',
      'Can I refuned if I am not satisfied?',
    ];
    questions.forEach((q) => {
      expect(screen.getByRole('button', { name: q })).toBeInTheDocument();
    });
  });

  it('shows the first question expanded and the rest collapsed', () => {
    const { container } = render(<Faq />);
    const collapses = container.querySelectorAll('.accordion-collapse');
    expect(collapses).toHaveLength(4);
    expect(collapses[0]).toHaveClass('show');
    expect(collapses[1]).not.toHaveClass('show');
  });
});
