import Testimonial from "./testimonial.model.js";

export const createTestimonial = async (data) => await Testimonial.create(data);

export const getTestimonials = async () =>
    await Testimonial.find({ isDeleted: false }).sort({ createdAt: -1 });

export const getTestimonialById = async (id) => await Testimonial.findById(id);

export const updateTestimonial = async (id, data) =>
    await Testimonial.findByIdAndUpdate(id, data, { new: true });

export const deleteTestimonial = async (id) => await Testimonial.findByIdAndDelete(id);
