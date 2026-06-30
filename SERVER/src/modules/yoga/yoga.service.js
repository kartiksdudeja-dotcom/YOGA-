import YogaPose from "./yoga.model.js";

export const createYogaPose = async (data) => {
  return await YogaPose.create(data);
};

export const getYogaPoses = async () => {
  return await YogaPose.find({ isDeleted: false, status: "Published" })
    .sort({ createdAt: -1 })
    .populate("category", "name slug");
};

export const getYogaPoseById = async (id) => {
  return await YogaPose.findById(id).populate("category", "name slug");
};

export const updateYogaPose = async (id, data) => {
  return await YogaPose.findByIdAndUpdate(id, data, { new: true });
};

export const deleteYogaPose = async (id) => {
  return await YogaPose.findByIdAndDelete(id);
};
