// frontend/src/utils/api.js
import axios from "axios";
export const BASE = "http://10.150.16.62:5000"; // change to your backend IP
export const api = axios.create({
  baseURL: BASE + "/api",
  timeout: 15000,
});
