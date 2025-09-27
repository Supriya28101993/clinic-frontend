// src/services/api.js
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://192.168.29.184:8080', // full backend URL
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;
