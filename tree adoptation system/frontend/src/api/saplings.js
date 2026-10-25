import api from "./axios.js";

export const getSaplingsRequest = () => api.get("/saplings").then((r) => r.data);
export const getMySaplingOrdersRequest = () => api.get("/saplings/mine").then((r) => r.data);
