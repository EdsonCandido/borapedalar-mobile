import { API_URL } from '@/constants/api';
import axios from 'axios';

const http = axios.create({
  baseURL: API_URL,
  timeout: 1000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export default http;
