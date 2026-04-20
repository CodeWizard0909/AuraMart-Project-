import axios from 'axios';

const API_BASE = 'https://fakestoreapi.com';

// Axios instance with defaults
const api = axios.create({
  baseURL: API_BASE,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Fetch all products
 * @returns {Promise<Array>}
 */
export const fetchAllProducts = async () => {
  const { data } = await api.get('/products');
  return data;
};

/**
 * Fetch a single product by ID
 * @param {number|string} id
 * @returns {Promise<Object>}
 */
export const fetchProductById = async (id) => {
  const { data } = await api.get(`/products/${id}`);
  return data;
};

/**
 * Fetch all available categories
 * @returns {Promise<string[]>}
 */
export const fetchCategories = async () => {
  const { data } = await api.get('/products/categories');
  return data;
};

/**
 * Fetch products by category
 * @param {string} category
 * @returns {Promise<Array>}
 */
export const fetchProductsByCategory = async (category) => {
  const { data } = await api.get(`/products/category/${category}`);
  return data;
};

export default api;
