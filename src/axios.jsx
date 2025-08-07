import axios from "axios";

const API = axios.create({
  baseURL: "http://13.60.79.110:5000/api",
});
delete API.defaults.headers.common["Authorization"];
export default API;
