import axios from 'axios';
import { throttledGetDataFromApi } from './index';

jest.mock('lodash', () => {
  const originalModule = jest.requireActual<typeof import('lodash')>('lodash');
  return {
    ...originalModule,
    throttle: (fn: (...args: unknown[]) => unknown) => fn,
  };
});

describe('throttledGetDataFromApi', () => {
  const mockGet = jest.fn();
  const mockData = { id: 1, title: 'Test Post' };

  beforeEach(() => {
    mockGet.mockResolvedValue({ data: mockData });
    jest.spyOn(axios, 'create').mockReturnValue({
      get: mockGet,
    } as unknown as ReturnType<typeof axios.create>);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('should create instance with provided base url', async () => {
    await throttledGetDataFromApi('/posts/1');

    expect(axios.create).toHaveBeenCalledWith({
      baseURL: 'https://jsonplaceholder.typicode.com',
    });
  });

  test('should perform request to correct provided url', async () => {
    const relativePath = '/posts/1';
    await throttledGetDataFromApi(relativePath);

    expect(mockGet).toHaveBeenCalledWith(relativePath);
  });

  test('should return response data', async () => {
    const result = await throttledGetDataFromApi('/posts/1');

    expect(result).toEqual(mockData);
  });
});
