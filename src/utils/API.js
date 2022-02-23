import axios from "axios";

const api = axios.create({
  baseURL: "https://int.wallburners.art/api/v2",
});

export default api;
