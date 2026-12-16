import axios from 'axios';
import { env } from 'src/config/env';
import { API_TIMEOUT_MS } from 'src/lib/api/constants';

function createHttpClient() {
  return axios.create({
    baseURL: env.VITE_API_BASE_URL,
    withCredentials: true,
    timeout: API_TIMEOUT_MS,
  });
}

export const http = createHttpClient();
