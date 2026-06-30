import Category from "./category.model.js";

export const createCategory = async (data) => {
    return await Category.create(data);
};

export const getCategories = async () => {
    return await Category.find().sort({ displayOrder: 1 });
};

export const getCategoryById = async (id) => {
    return await Category.findById(id);
};

export const updateCategory = async (id, data) => {
    return await Category.findByIdAndUpdate(id, data, {
        new: true,
    });
};

export const deleteCategory = async (id) => {
    return await Category.findByIdAndDelete(id);
};
