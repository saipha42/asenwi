import Dycar, { Collapse } from 'components/dyanmic-import';

describe('dyanmic-import', () => {
  it('exports a default dynamic component and a named Collapse component', () => {
    expect(Dycar).toBeDefined();
    expect(Collapse).toBeDefined();
  });
});
