import Axios from "../../services/index";

const BLOGS_API = {
  fetch: async (params) => {
    return await Axios.get(`/tasks`, { params });
  },
  getById: async (id) => {
    return await Axios.get(`/tasks/${id}`);
  },
  create: async (data) => {
    return await Axios.post(`/tasks`, data);
  },
  update: async (id, data) => {
    return await Axios.put(`/tasks/${id}`, data);
  },
  delete: async (id) => {
    return await Axios.delete(`/tasks/${id}`);
  },
};

export default BLOGS_API;
