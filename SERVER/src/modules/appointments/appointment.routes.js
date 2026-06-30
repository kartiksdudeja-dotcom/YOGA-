import express from "express";
import * as AppointmentController from "./appointment.controller.js";
import { protect } from "../../middleware/auth.middleware.js";
import adminOnly from "../../middleware/admin.middleware.js";

const router = express.Router();

// Public — book an appointment
router.post("/", AppointmentController.createAppointment);

// Admin-only routes
router.get("/",       protect, adminOnly, AppointmentController.getAppointments);
router.get("/today",  protect, adminOnly, AppointmentController.getTodaysAppointments);
router.get("/:id",    protect, adminOnly, AppointmentController.getAppointment);
router.put("/:id",    protect, adminOnly, AppointmentController.updateAppointment);
router.delete("/:id", protect, adminOnly, AppointmentController.deleteAppointment);

export default router;
