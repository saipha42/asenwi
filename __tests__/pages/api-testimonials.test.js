import handler from 'pages/api/testimonials';
import { connectToDb } from 'lib/connectdb';

jest.mock('lib/connectdb', () => ({
  connectToDb: jest.fn(),
}));

function createRes() {
  const res = {};
  res.status = jest.fn(() => res);
  res.json = jest.fn(() => res);
  return res;
}

describe('pages/api/testimonials handler', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('responds with 200 and the testimonial documents', async () => {
    const docs = [
      { name: 'Alice', review: 'Great' },
      { name: 'Bob', review: 'Nice' },
    ];
    const toArray = jest.fn().mockResolvedValue(docs);
    const find = jest.fn(() => ({ toArray }));
    const collection = jest.fn(() => ({ find }));
    const db = jest.fn(() => ({ collection }));
    connectToDb.mockResolvedValue({ mongoClient: { db } });

    const res = createRes();
    await handler({}, res);

    expect(db).toHaveBeenCalledWith('vercel-integrate');
    expect(collection).toHaveBeenCalledWith('testimonial');
    expect(find).toHaveBeenCalledWith({});
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith(docs);
  });

  it('logs the error and does not send a response when the query fails', async () => {
    const error = new Error('db down');
    connectToDb.mockRejectedValue(error);
    const logSpy = jest.spyOn(console, 'log').mockImplementation(() => {});

    const res = createRes();
    await handler({}, res);

    expect(res.status).not.toHaveBeenCalled();
    expect(res.json).not.toHaveBeenCalled();
    expect(logSpy).toHaveBeenCalledWith('Connection error: on api ', error);
    logSpy.mockRestore();
  });
});
