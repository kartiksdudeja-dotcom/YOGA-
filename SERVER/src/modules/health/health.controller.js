import * as HealthService from "./health.service.js";
import asyncHandler from "../../utils/asyncHandler.js";
import ApiResponse from "../../utils/ApiResponse.js";

export const createHealthCondition = asyncHandler(async (req, res) => {
    const health = await HealthService.createHealthCondition(req.body);
    res.status(201).json(new ApiResponse(201, "Health Condition Created", health));
});

export const getHealthConditions = asyncHandler(async (req, res) => {
    const healthConditions = await HealthService.getHealthConditions();
    res.json(new ApiResponse(200, "Health Conditions fetched successfully", healthConditions));
});

export const getHealthCondition = asyncHandler(async (req, res) => {
    const health = await HealthService.getHealthConditionById(req.params.id);
    res.json(new ApiResponse(200, "Health Condition fetched successfully", health));
});

export const updateHealthCondition = asyncHandler(async (req, res) => {
    const health = await HealthService.updateHealthCondition(req.params.id, req.body);
    res.json(new ApiResponse(200, "Updated Successfully", health));
});

export const deleteHealthCondition = asyncHandler(async (req, res) => {
    await HealthService.deleteHealthCondition(req.params.id);
    res.json(new ApiResponse(200, "Deleted Successfully"));
});
