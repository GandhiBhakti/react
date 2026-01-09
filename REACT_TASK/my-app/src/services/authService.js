import axios from 'axios';

const API_URL = 'https://dummyjson.com';

const login = async (userData) => {
  const response = await axios.post(`${API_URL}/auth/login`, userData);
  return response;
};

const register = async (userData) => {
  const response = await axios.post(`${API_URL}/users/add`, userData);
  return response;
};

const logout = () => {
  return Promise.resolve();
};

const authService = {
  login,
  register,
  logout,
};

export default authService;
