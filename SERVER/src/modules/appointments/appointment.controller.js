import * as AppointmentService from "./appointment.service.js";
import asyncHandler from "../../utils/asyncHandler.js";
import ApiResponse from "../../utils/ApiResponse.js";
import ApiError from "../../utils/ApiError.js";

// POST /api/v1/appointments — public booking
export const createAppointment = asyncHandler(async (req, res) => {
  const appointment = await AppointmentService.createAppointment(req.body);
  res.status(201).json(new ApiResponse(201, "Appointment booked successfully! We'll confirm shortly. 🙏", appointment));
});

// GET /api/v1/appointments — admin only
export const getAppointments = asyncHandler(async (req, res) => {
  const { status, date, page = 1, limit = 20 } = req.query;

  const filter = {};
  if (status) filter.status = status;
  if (date) {
    const d = new Date(date);
    const start = new Date(d.setHours(0, 0, 0, 0));
    const end = new Date(d.setHours(23, 59, 59, 999));
    filter.date = { $gte: start, $lte: end };
  }

  const skip = (page - 1) * limit;
  const [appointments, total] = await Promise.all([
    AppointmentService.getAppointments(filter, skip, parseInt(limit)),
    AppointmentService.countAppointments(filter),
  ]);

  res.json(
    new ApiResponse(200, "Appointments fetched", {
      appointments,
      pagination: { total, page: parseInt(page), limit: parseInt(limit), pages: Math.ceil(total / limit) },
    })
  );
});

// GET /api/v1/appointments/today — admin only
export const getTodaysAppointments = asyncHandler(async (req, res) => {
  const appointments = await AppointmentService.getTodaysAppointments();
  res.json(new ApiResponse(200, "Today's appointments fetched", appointments));
});

// GET /api/v1/appointments/:id — admin only
export const getAppointment = asyncHandler(async (req, res) => {
  const appointment = await AppointmentService.getAppointmentById(req.params.id);
  if (!appointment || appointment.isDeleted) throw new ApiError(404, "Appointment not found");
  res.json(new ApiResponse(200, "Appointment fetched", appointment));
});

// PUT /api/v1/appointments/:id — admin only (confirm, cancel, complete)
export const updateAppointment = asyncHandler(async (req, res) => {
  const appointment = await AppointmentService.updateAppointment(req.params.id, req.body);
  if (!appointment) throw new ApiError(404, "Appointment not found");
  res.json(new ApiResponse(200, "Appointment updated", appointment));
});

// DELETE /api/v1/appointments/:id — admin only (soft delete)
export const deleteAppointment = asyncHandler(async (req, res) => {
  await AppointmentService.deleteAppointment(req.params.id);
  res.json(new ApiResponse(200, "Appointment deleted"));
});
