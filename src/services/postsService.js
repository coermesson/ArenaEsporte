import axios from 'axios';

const postsFetch = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com/',
  timeout: 5000,
});

export default postsFetch;