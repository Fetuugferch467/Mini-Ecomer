import axios from "axios";
const MAIN_URL = "http://localhost:4002/cart";

export const addToCartAPI = (userId, product) =>
  axios.post(`${MAIN_URL}/add`, {
    userId,
    productId: product.id,   // ✅ FIXED
    product
  });

export const getCartAPI = (userId) =>
  axios.get(`${MAIN_URL}/${userId}`);

export const updateQuantityAPI = (cartId, quantity) =>
  axios.put(`${MAIN_URL}/update`, { cartId, quantity });

export const removeFromCartAPI = (cartId) =>
  axios.delete(`${MAIN_URL}/remove/${cartId}`);
