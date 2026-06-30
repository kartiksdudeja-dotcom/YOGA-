import HealthCondition from "./health.model.js";

export const createHealthCondition = async (data) => {
    return await HealthCondition.create(data);
};

export const getHealthConditions = async () => {
    return await HealthCondition.find({ isDeleted: false }).sort({ createdAt: -1 })
        .populate("category", "name slug")
        .populate("recommendedYoga", "name slug")
        .populate("relatedBlogs", "title slug");
};

export const getHealthConditionById = async (id) => {
    return await HealthCondition.findById(id)
        .populate("category", "name slug")
        .populate("recommendedYoga", "name slug")
        .populate("relatedBlogs", "title slug");
};

export const updateHealthCondition = async (id, data) => {
    return await HealthCondition.findByIdAndUpdate(id, data, {
        new: true,
    });
};

export const deleteHealthCondition = async (id) => {
    return await HealthCondition.findByIdAndDelete(id);
};
