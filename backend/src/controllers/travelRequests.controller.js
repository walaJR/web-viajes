import { TravelRequestInputSchema } from "../validators/travelRequest.schema.js";
import { createRequest, listRequests, deleteRequestById } from "../services/travelRequests.service.js";
import { delay } from "../utils/delay.js";

export const createTravelRequestController = (req, res, next) => {
  try {
    const parsed = TravelRequestInputSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ message: "Validation error", details: parsed.error.flatten() });
    }
    const created = createRequest(parsed.data);
    return res.status(201).json(created);
  } catch (e) {
    next(e);
  }
};

export const listTravelRequestsController = async (req, res, next) => {
  try {
    await delay(3000); // espera simulada 3 segundos para listados
    return res.json(listRequests());
  } catch (e) {
    next(e);
  }
};

export const deleteTravelRequestController = (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) return res.status(400).json({ message: "Invalid id" });

    const ok = deleteRequestById(id);
    if (!ok) return res.status(404).json({ message: "Not found" });

    return res.status(204).send();
  } catch (e) {
    next(e);
  }
};