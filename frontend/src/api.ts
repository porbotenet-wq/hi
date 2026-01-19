import axios from 'axios';

// Since we configured proxy in vite.config.ts, we can use relative paths
export const api = axios.create({
  baseURL: '/',
});
