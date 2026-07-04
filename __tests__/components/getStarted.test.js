import { render, screen } from '@testing-library/react';
import GetStarted from 'components/getStarted';

describe('GetStarted', () => {
  it('renders the section headings', () => {
    render(<GetStarted />);
    expect(
      screen.getByRole('heading', { name: /get started/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /start your project/i })
    ).toBeInTheDocument();
  });

  it('renders the contact form inputs', () => {
    render(<GetStarted />);
    expect(screen.getByPlaceholderText('First Name')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Second Name')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Email')).toBeInTheDocument();
    expect(
      screen.getByPlaceholderText('Leave a comment here')
    ).toBeInTheDocument();
  });

  it('renders a submit button', () => {
    render(<GetStarted />);
    expect(
      screen.getByRole('button', { name: /submit/i })
    ).toBeInTheDocument();
  });
});
