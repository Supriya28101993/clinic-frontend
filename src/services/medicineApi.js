import axios from 'axios';


export const getAllMedicines = async () => {
  const res = await api.get('/medicines');
  return res.data;
};

export const getMedicineById = async (id) => {
  const res = await api.get(`/${id}`);
  return res.data;
};

export const createMedicine = async (medicine) => {
  const res = await api.post('/', medicine);
  return res.data;
};

export const updateMedicine = async (id, medicine) => {
  const res = await api.put(`/${id}`, medicine);
  return res.data;
};

export const deleteMedicine = async (id) => {
  const res = await api.delete(`/${id}`);
  return res.data;
};
