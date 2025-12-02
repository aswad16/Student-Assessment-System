// src/utils/api.js
import axios from "axios";
export const BASE = "http://10.194.94.62:5000"; 
export const api = axios.create({
  baseURL: BASE + "/api",
  timeout: 15000,
});
