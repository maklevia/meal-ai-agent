import axios from 'axios';

function createHttpClient() {
  return axios.create({
    baseURL: '',
    withCredentials: true,
    timeout: 20_000,
  });
}

export const http = createHttpClient();
