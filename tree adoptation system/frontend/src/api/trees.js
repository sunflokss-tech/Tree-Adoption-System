import api from "./axios.js";

export const getTreesRequest = (params) => api.get("/trees", { params }).then((r) => r.data);
export const getSpeciesRequest = () => api.get("/trees/species").then((r) => r.data);
export const getTreeByIdRequest = (id) => api.get(`/trees/${id}`).then((r) => r.data);
export const getImpactStatsRequest = () => api.get("/trees/stats/impact").then((r) => r.data);
