import axios from "axios";

const api = axios.create({
  baseURL: "https://wallburners.art/api/v2",
});

export default api;
