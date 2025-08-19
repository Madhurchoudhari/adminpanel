// src/helpers/httpClient.js
import axios from 'axios';

const httpClient = axios.create({
  baseURL: 'https://admin-api.sjamicrofoundation.com/api', // <-- Your API root
  headers: {
    'Content-Type': 'application/json'
  },
  withCredentials: true // set to true if backend uses cookies
});

export default httpClient;
