import Video from "./video.model.js";

export const createVideo = async (data) => await Video.create(data);

export const getVideos = async () =>
    await Video.find({ isDeleted: false }).sort({ createdAt: -1 }).populate("category", "name slug");

export const getVideoById = async (id) =>
    await Video.findById(id).populate("category", "name slug");

export const updateVideo = async (id, data) =>
    await Video.findByIdAndUpdate(id, data, { new: true });

export const deleteVideo = async (id) => await Video.findByIdAndDelete(id);
