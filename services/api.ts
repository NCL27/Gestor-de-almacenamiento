import axios from 'axios';

const api = axios.create({
  baseURL: 'https://localhost:7133',
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.response.use(
  (response: any) => response,
  (  error: any) => {
    console.error('Error de API:', error);
    return Promise.reject(error);
  }
);
export default api;