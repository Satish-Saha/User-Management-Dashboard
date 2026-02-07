import axios from 'axios';

// MockAPI endpoint
const API_BASE_URL = 'https://6986d6a48bacd1d773ebd8a4.mockapi.io/users';

export const getUsers = async () => {
  const response = await axios.get(API_BASE_URL);
  return response.data;
};

export const createUser = async (user) => {
  const response = await axios.post(API_BASE_URL, user);
  return response.data;
};

export const updateUser = async (id, user) => {
  const response = await axios.put(`${API_BASE_URL}/${id}`, user);
  return response.data;
};

export const deleteUser = async (id) => {
  const response = await axios.delete(`${API_BASE_URL}/${id}`);
  return response.data;
};
