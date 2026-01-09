import axios from 'axios';

const API_URL = 'https://dummyjson.com/products';

const getProducts = async (params = {}) => {
  const response = await axios.get(API_URL, { params });
  return response;
};

const getProduct = async (id) => {
  const response = await axios.get(`${API_URL}/${id}`);
  return response;
};

const createProduct = async (productData) => {
  const response = await axios.post(API_URL, productData);
  return response;
};

const updateProduct = async (id, productData) => {
  const response = await axios.put(`${API_URL}/${id}`, productData);
  return response;
};

const deleteProduct = async (id) => {
  const response = await axios.delete(`${API_URL}/${id}`);
  return response;
};

const productService = {
  getProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
};

export default productService;
