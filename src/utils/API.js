import axios from "axios";

const api = axios.create({
  baseURL: `https://${process.env['DOMAIN'] ?? 'wallburners.art'}/api/v2`,
});

export default api;
