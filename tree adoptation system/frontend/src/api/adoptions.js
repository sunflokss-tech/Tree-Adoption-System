import api from "./axios.js";

export const createAdoptionRequest = (data) => api.post("/adoptions", data).then((r) => r.data);
export const getMyAdoptionsRequest = () => api.get("/adoptions/mine").then((r) => r.data);
export const getAdoptionByIdRequest = (id) => api.get(`/adoptions/${id}`).then((r) => r.data);
export const cancelAdoptionRequest = (id) => api.put(`/adoptions/${id}/cancel`).then((r) => r.data);
