import Gallery from "./gallery.model.js";

export const createGallery = async (data) => {
    return await Gallery.create(data);
};

export const getGalleries = async () => {
    return await Gallery.find({ isDeleted: false }).sort({ createdAt: -1 });
};

export const getGalleryById = async (id) => {
    return await Gallery.findById(id);
};

export const updateGallery = async (id, data) => {
    return await Gallery.findByIdAndUpdate(id, data, { new: true });
};

export const deleteGallery = async (id) => {
    return await Gallery.findByIdAndDelete(id);
};
