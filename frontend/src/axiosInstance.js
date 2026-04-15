import axios from "axios";

export const studentBaseUrl = axios.create({
  baseURL: "http://localhost:4000/api/v1.0.0/student",
});
