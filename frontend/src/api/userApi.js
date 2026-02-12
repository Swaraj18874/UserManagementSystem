import axios from "axios";

const API = "http://localhost:5000/api/users";

export const fetchUsers = (page, search) =>
  axios.get(`${API}?page=${page}&search=${search}`);

export const createUser = (data) => axios.post(API, data);
export const getUser = (id) => axios.get(`${API}/${id}`);
export const updateUser = (id, data) =>
  axios.put(`${API}/${id}`, data);
export const deleteUser = (id) =>
  axios.delete(`${API}/${id}`);
export const exportUsers = () =>
  window.open(`${API}/export`);
