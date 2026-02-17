import store from "../storage/inMemoryStore.js";
import { nextId } from "../utils/idGenerator.js";

export const createRequest = (input) => {
  const now = new Date();

  const newReq = {
    id: nextId(),                          // correlativo automático
    dni: input.dni,
    email: input.email,
    clientName: input.clientName,
    origin: input.origin,
    destination: input.destination,
    tripType: input.tripType,
    departureAt: input.departureAt,
    returnAt: input.returnAt,
    registeredAt: now.toISOString(),       // fecha/hora registro
    status: input.status,
  };

  store.requests.push(newReq);
  return newReq;
};

export const listRequests = () => {
  return [...store.requests].sort((a, b) => b.id - a.id);
};

export const deleteRequestById = (id) => {
  const idx = store.requests.findIndex((r) => r.id === id);
  if (idx === -1) return false;
  store.requests.splice(idx, 1);
  return true;
};