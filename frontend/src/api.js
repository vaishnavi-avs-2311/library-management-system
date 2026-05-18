import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:5000/api"
});

API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");

  if (token && token !== "undefined" && token !== "null") {
    req.headers.Authorization = token;
  }

  return req;
});

export default API;
