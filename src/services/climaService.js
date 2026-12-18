import axios from 'axios';

const climaFetch = axios.create({
  baseURL: 'https://api.open-meteo.com/v1/forecast',
  timeout: 5000,
});

export default climaFetch;