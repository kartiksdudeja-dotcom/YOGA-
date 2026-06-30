import * as SettingsService from "./settings.service.js";
import asyncHandler from "../../utils/asyncHandler.js";
import ApiResponse from "../../utils/ApiResponse.js";

export const getSettings = asyncHandler(async (req, res) => {
    const settings = await SettingsService.getSettings();
    res.json(new ApiResponse(200, "Settings fetched successfully", settings));
});

export const updateSettings = asyncHandler(async (req, res) => {
    const settings = await SettingsService.updateSettings(req.body);
    res.json(new ApiResponse(200, "Settings Updated", settings));
});
