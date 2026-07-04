import { getStaticProps } from 'pages/index';
import { connectToDb } from 'lib/connectdb';

jest.mock('lib/connectdb', () => ({
  connectToDb: jest.fn(),
}));

describe('pages/index getStaticProps', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('returns testimonials serialized as JSON', async () => {
    const docs = [{ name: 'Alice', review: 'Great', position: 'CEO' }];
    const toArray = jest.fn().mockResolvedValue(docs);
    const find = jest.fn(() => ({ toArray }));
    const collection = jest.fn(() => ({ find }));
    const db = jest.fn(() => ({ collection }));
    connectToDb.mockResolvedValue({ mongoClient: { db } });

    const result = await getStaticProps();

    expect(db).toHaveBeenCalledWith('vercel-integrate');
    expect(collection).toHaveBeenCalledWith('testimonial');
    expect(result).toEqual({ props: { testimos: JSON.stringify(docs) } });
  });

  it('falls back to an empty array when the connection fails', async () => {
    connectToDb.mockRejectedValue(new Error('db down'));
    const logSpy = jest.spyOn(console, 'log').mockImplementation(() => {});

    const result = await getStaticProps();

    expect(result).toEqual({ props: { testimos: [] } });
    logSpy.mockRestore();
  });
});
