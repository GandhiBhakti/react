export const API_BASE_URL = 'https://dummyjson.com';

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/users/add',
  },
  PRODUCTS: {
    LIST: '/products',
    DETAIL: (id) => `/products/${id}`,
    CREATE: '/products/add',
    UPDATE: (id) => `/products/${id}`,
    DELETE: (id) => `/products/${id}`,
  },
};

export const STORAGE_KEYS = {
  TOKEN: 'token',
  USER: 'user',
};

export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 10,
  DEFAULT_PAGE: 1,
};

export const MESSAGES = {
  AUTH: {
    LOGIN_SUCCESS: 'Login successful!',
    LOGIN_ERROR: 'Invalid credentials. Please try again.',
    REGISTER_SUCCESS: 'Registration successful!',
    REGISTER_ERROR: 'Registration failed. Please try again.',
    LOGOUT_SUCCESS: 'Logout successful!',
  },
  PRODUCTS: {
    FETCH_SUCCESS: 'Products fetched successfully!',
    FETCH_ERROR: 'Failed to fetch products.',
    CREATE_SUCCESS: 'Product created successfully!',
    CREATE_ERROR: 'Failed to create product.',
    UPDATE_SUCCESS: 'Product updated successfully!',
    UPDATE_ERROR: 'Failed to update product.',
    DELETE_SUCCESS: 'Product deleted successfully!',
    DELETE_ERROR: 'Failed to delete product.',
    DELETE_CONFIRM: 'Are you sure you want to delete this product?',
  },
};

export const VALIDATION = {
  REQUIRED: 'This field is required',
  EMAIL_INVALID: 'Please enter a valid email address',
  MIN_LENGTH: (min) => `Minimum ${min} characters required`,
  MAX_LENGTH: (max) => `Maximum ${max} characters allowed`,
  POSITIVE_NUMBER: 'Please enter a positive number',
};

export const PRODUCT_CATEGORIES = [
  { value: 'smartphones', label: 'Smartphones' },
  { value: 'laptops', label: 'Laptops' },
  { value: 'fragrances', label: 'Fragrances' },
  { value: 'skincare', label: 'Skincare' },
  { value: 'groceries', label: 'Groceries' },
  { value: 'home-decoration', label: 'Home Decoration' },
  { value: 'furniture', label: 'Furniture' },
  { value: 'tops', label: 'Tops' },
  { value: 'womens-dresses', label: 'Women\'s Dresses' },
  { value: 'womens-shoes', label: 'Women\'s Shoes' },
  { value: 'mens-shirts', label: 'Men\'s Shirts' },
  { value: 'mens-shoes', label: 'Men\'s Shoes' },
  { value: 'mens-watches', label: 'Men\'s Watches' },
  { value: 'womens-watches', label: 'Women\'s Watches' },
  { value: 'womens-bags', label: 'Women\'s Bags' },
  { value: 'womens-jewellery', label: 'Women\'s Jewellery' },
  { value: 'sunglasses', label: 'Sunglasses' },
  { value: 'automotive', label: 'Automotive' },
  { value: 'motorcycle', label: 'Motorcycle' },
  { value: 'lighting', label: 'Lighting' },
];
