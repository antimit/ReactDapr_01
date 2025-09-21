import axios from "axios";
import { API_BACKEND_BASE_URL } from "../constants/constants";

const api = axios.create({
  baseURL: API_BACKEND_BASE_URL,
  // withCredentials: true,    
});




export default api;
