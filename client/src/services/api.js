import axios from "axios";

const BASE_URL = "http://localhost:5000/api";

export const uploadResume = (file, role) => {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("role", role);

  return axios.post(`${BASE_URL}/resume/upload`, formData);
};

export const getQuestions = (data) => {
  return axios.post(`${BASE_URL}/resume/questions`, data);
};