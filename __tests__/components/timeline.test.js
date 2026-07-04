import { render, screen } from '@testing-library/react';
import Timeline from 'pages/timeline';

describe('Timeline page', () => {
  it('renders the timeline placeholder text', () => {
    render(<Timeline />);
    expect(screen.getByText('Timeline')).toBeInTheDocument();
  });
});
