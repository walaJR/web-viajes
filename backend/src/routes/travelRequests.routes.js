import { Router } from "express";
import {
  createTravelRequestController,
  listTravelRequestsController,
  deleteTravelRequestController,
} from "../controllers/travelRequests.controller.js";

const router = Router();

router.get("/", listTravelRequestsController);
router.post("/", createTravelRequestController);
router.delete("/:id", deleteTravelRequestController);

export default router;