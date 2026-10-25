import api from "./axios.js";

// Tree adoption checkout
export const createOrderRequest = (data) => api.post("/payments/create-order", data).then((r) => r.data);
export const verifyAndAdoptRequest = (data) =>
  api.post("/payments/verify-and-adopt", data).then((r) => r.data);

// Standalone sapling checkout
export const createSaplingOrderRequest = (data) =>
  api.post("/payments/create-sapling-order", data).then((r) => r.data);
export const verifySaplingOrderRequest = (data) =>
  api.post("/payments/verify-sapling-order", data).then((r) => r.data);
