import express from "express";
import {
  getUpcomingEvents,
  getAllEvents,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent,
} from "../controllers/event-controller.js";
import { authenticate } from "../middleware/auth.js";

const router = express.Router();

router.get("/upcoming", getUpcomingEvents);
router.get("/", getAllEvents);
router.get("/:id", getEventById);

router.post("/", authenticate, createEvent);
router.patch("/:id", authenticate, updateEvent);
router.delete("/:id", authenticate, deleteEvent);

export default router;