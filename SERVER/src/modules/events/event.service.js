import Event from "./event.model.js";

export const createEvent = async (data) => await Event.create(data);

export const getEvents = async () =>
    await Event.find({ isDeleted: false }).sort({ startDate: 1 });

export const getEventById = async (id) => await Event.findById(id);

export const updateEvent = async (id, data) =>
    await Event.findByIdAndUpdate(id, data, { new: true });

export const deleteEvent = async (id) => await Event.findByIdAndDelete(id);
