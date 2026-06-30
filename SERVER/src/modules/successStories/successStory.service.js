import SuccessStory from "./successStory.model.js";

export const createStory = async (data) => await SuccessStory.create(data);

export const getStories = async (filter = {}) =>
  await SuccessStory.find({ isDeleted: false, isApproved: true, ...filter })
    .sort({ isFeatured: -1, createdAt: -1 })
    .populate("relatedCondition", "name slug");

export const getAllStories = async () =>
  await SuccessStory.find({ isDeleted: false })
    .sort({ createdAt: -1 })
    .populate("relatedCondition", "name slug");

export const getStoryById = async (id) =>
  await SuccessStory.findById(id).populate("relatedCondition", "name slug");

export const updateStory = async (id, data) =>
  await SuccessStory.findByIdAndUpdate(id, data, { new: true, runValidators: true });

export const deleteStory = async (id) =>
  await SuccessStory.findByIdAndUpdate(id, { isDeleted: true }, { new: true });

export const approveStory = async (id) =>
  await SuccessStory.findByIdAndUpdate(id, { isApproved: true }, { new: true });

export const incrementViews = async (id) =>
  await SuccessStory.findByIdAndUpdate(id, { $inc: { views: 1 } }, { new: true });
