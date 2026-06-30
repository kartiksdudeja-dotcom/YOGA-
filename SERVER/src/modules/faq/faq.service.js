import FAQ from "./faq.model.js";

export const createFAQ = async (data) => await FAQ.create(data);

export const getFAQs = async (filter = {}) =>
  await FAQ.find({ isDeleted: false, isPublished: true, ...filter }).sort({ category: 1, displayOrder: 1 });

export const getAllFAQs = async () =>
  await FAQ.find({ isDeleted: false }).sort({ category: 1, displayOrder: 1 });

export const getFAQById = async (id) => await FAQ.findById(id);

export const updateFAQ = async (id, data) =>
  await FAQ.findByIdAndUpdate(id, data, { new: true, runValidators: true });

export const deleteFAQ = async (id) =>
  await FAQ.findByIdAndUpdate(id, { isDeleted: true }, { new: true });

export const incrementViews = async (id) =>
  await FAQ.findByIdAndUpdate(id, { $inc: { views: 1 } }, { new: true });
