import * as VideoService from "./video.service.js";
import asyncHandler from "../../utils/asyncHandler.js";
import ApiResponse from "../../utils/ApiResponse.js";

export const createVideo = asyncHandler(async (req, res) => {
    const video = await VideoService.createVideo(req.body);
    res.status(201).json(new ApiResponse(201, "Video Created", video));
});

export const getVideos = asyncHandler(async (req, res) => {
    const videos = await VideoService.getVideos();
    res.json(new ApiResponse(200, "Videos fetched successfully", videos));
});

export const getVideo = asyncHandler(async (req, res) => {
    const video = await VideoService.getVideoById(req.params.id);
    res.json(new ApiResponse(200, "Video fetched successfully", video));
});

export const updateVideo = asyncHandler(async (req, res) => {
    const video = await VideoService.updateVideo(req.params.id, req.body);
    res.json(new ApiResponse(200, "Updated Successfully", video));
});

export const deleteVideo = asyncHandler(async (req, res) => {
    await VideoService.deleteVideo(req.params.id);
    res.json(new ApiResponse(200, "Deleted Successfully"));
});
