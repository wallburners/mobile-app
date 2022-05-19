import axios from "axios";
import Config from './Config';

const api = axios.create({
  baseURL: `https://${Config.domain}/api/v2`,
});

export default api;
