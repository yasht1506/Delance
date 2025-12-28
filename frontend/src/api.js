import axios from 'axios';

// This creates the connection to your Python backend
const api = axios.create({ 
  baseURL: 'http://localhost:8000' 
});

export default api;