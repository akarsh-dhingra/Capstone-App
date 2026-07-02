import axios from 'axios';
import { randomDelay } from '@/utils/helpers';

export const BASE_URL = 'https://api.yourapp.com';

export const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use(async (config) => {
  await randomDelay(300, 800);
  return config;
});

export async function mockRequest<T>(data: T, shouldFail = false): Promise<T> {
  await randomDelay(300, 800);
  if (shouldFail) throw new Error('Network request failed');
  return data;
}
