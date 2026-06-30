import Appointment from "./appointment.model.js";

export const createAppointment = async (data) => await Appointment.create(data);

export const getAppointments = async (filter = {}, skip = 0, limit = 20) =>
  await Appointment.find({ isDeleted: false, ...filter })
    .sort({ date: 1, createdAt: -1 })
    .skip(skip)
    .limit(limit);

export const countAppointments = async (filter = {}) =>
  await Appointment.countDocuments({ isDeleted: false, ...filter });

export const getAppointmentById = async (id) => await Appointment.findById(id);

export const updateAppointment = async (id, data) =>
  await Appointment.findByIdAndUpdate(id, data, { new: true, runValidators: true });

export const deleteAppointment = async (id) =>
  await Appointment.findByIdAndUpdate(id, { isDeleted: true }, { new: true });

export const getTodaysAppointments = async () => {
  const start = new Date();
  start.setHours(0, 0, 0, 0);
  const end = new Date();
  end.setHours(23, 59, 59, 999);
  return await Appointment.find({ isDeleted: false, date: { $gte: start, $lte: end } }).sort({ date: 1 });
};
