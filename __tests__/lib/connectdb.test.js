/**
 * Tests for lib/connectdb.js
 *
 * connectdb reads process.env.MONGODB_URI at module-load time and throws if it
 * is missing, so each scenario loads the module in isolation with the env set
 * (or unset) as needed.
 */

const mockConnect = jest.fn();
const MongoClientMock = jest.fn(() => ({ connect: mockConnect }));

jest.mock('mongodb', () => ({
  MongoClient: MongoClientMock,
}));

describe('lib/connectdb', () => {
  const OLD_ENV = process.env;

  beforeEach(() => {
    jest.resetModules();
    mockConnect.mockReset();
    MongoClientMock.mockClear();
    process.env = { ...OLD_ENV };
  });

  afterAll(() => {
    process.env = OLD_ENV;
  });

  it('throws at import time when MONGODB_URI is not set', () => {
    delete process.env.MONGODB_URI;
    expect(() => require('lib/connectdb')).toThrow(
      'Please  add your mongodb uri env file'
    );
  });

  it('connects using MONGODB_URI and returns the client', async () => {
    process.env.MONGODB_URI = 'mongodb://localhost:27017';
    const connectedClient = { id: 'client' };
    mockConnect.mockResolvedValue(connectedClient);

    const { connectToDb } = require('lib/connectdb');
    const result = await connectToDb();

    expect(MongoClientMock).toHaveBeenCalledWith(
      'mongodb://localhost:27017',
      {}
    );
    expect(mockConnect).toHaveBeenCalledTimes(1);
    expect(result).toEqual({ mongoClient: connectedClient });
  });

  it('caches the client and does not reconnect on subsequent calls', async () => {
    process.env.MONGODB_URI = 'mongodb://localhost:27017';
    const connectedClient = { id: 'client' };
    mockConnect.mockResolvedValue(connectedClient);

    const { connectToDb } = require('lib/connectdb');
    const first = await connectToDb();
    const second = await connectToDb();

    expect(mockConnect).toHaveBeenCalledTimes(1);
    expect(first).toEqual({ mongoClient: connectedClient });
    expect(second).toEqual({ mongoClient: connectedClient });
  });

  it('logs and returns undefined when the connection fails', async () => {
    process.env.MONGODB_URI = 'mongodb://localhost:27017';
    const error = new Error('connection refused');
    mockConnect.mockRejectedValue(error);
    const logSpy = jest.spyOn(console, 'log').mockImplementation(() => {});

    const { connectToDb } = require('lib/connectdb');
    const result = await connectToDb();

    expect(result).toBeUndefined();
    expect(logSpy).toHaveBeenCalledWith(
      'Connection error while trying to connect',
      error
    );
    logSpy.mockRestore();
  });
});
