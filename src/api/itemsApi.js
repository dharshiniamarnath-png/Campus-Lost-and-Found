import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL || '';

const api = axios.create({
  baseURL: `${API_BASE}/api`,
});

export const fetchHealth = async () => {
  const { data } = await api.get('/health');
  return data;
};

export const fetchItems = async () => {
  const { data } = await api.get('/items');
  return data;
};

export const createItem = async (payload) => {
  const { data } = await api.post('/items', payload);
  return data;
};

export const claimItem = async (id, payload) => {
  const { data } = await api.patch(`/items/${id}/claim`, payload);
  return data;
};

export const deleteItem = async (id) => {
  const { data } = await api.delete(`/items/${id}`);
  return data;
};

export const resetItems = async () => {
  const { data } = await api.post('/items/reset');
  return data;
};
