import * as EventService from "./event.service.js";
import asyncHandler from "../../utils/asyncHandler.js";
import ApiResponse from "../../utils/ApiResponse.js";

export const createEvent = asyncHandler(async (req, res) => {
    const event = await EventService.createEvent(req.body);
    res.status(201).json(new ApiResponse(201, "Event Created", event));
});

export const getEvents = asyncHandler(async (req, res) => {
    const events = await EventService.getEvents();
    res.json(new ApiResponse(200, "Events fetched successfully", events));
});

export const getEvent = asyncHandler(async (req, res) => {
    const event = await EventService.getEventById(req.params.id);
    res.json(new ApiResponse(200, "Event fetched successfully", event));
});

export const updateEvent = asyncHandler(async (req, res) => {
    const event = await EventService.updateEvent(req.params.id, req.body);
    res.json(new ApiResponse(200, "Updated Successfully", event));
});

export const deleteEvent = asyncHandler(async (req, res) => {
    await EventService.deleteEvent(req.params.id);
    res.json(new ApiResponse(200, "Deleted Successfully"));
});
