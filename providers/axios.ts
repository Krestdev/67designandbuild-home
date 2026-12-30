import axios from "axios";

// Relative on purpose: this client only runs in the browser, and the API is served
// by this same app. A full URL breaks the site on any other host (e.g. www): CORS.
const baseURL = "/api";

const api = axios.create({
  baseURL,
  headers: {
    "Content-Type": "application/json"
  }
});

export default api;