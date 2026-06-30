import * as TestimonialService from "./testimonial.service.js";
import asyncHandler from "../../utils/asyncHandler.js";
import ApiResponse from "../../utils/ApiResponse.js";

export const createTestimonial = asyncHandler(async (req, res) => {
    const testimonial = await TestimonialService.createTestimonial(req.body);
    res.status(201).json(new ApiResponse(201, "Testimonial Submitted", testimonial));
});

export const getTestimonials = asyncHandler(async (req, res) => {
    const testimonials = await TestimonialService.getTestimonials();
    res.json(new ApiResponse(200, "Testimonials fetched successfully", testimonials));
});

export const getTestimonial = asyncHandler(async (req, res) => {
    const testimonial = await TestimonialService.getTestimonialById(req.params.id);
    res.json(new ApiResponse(200, "Testimonial fetched successfully", testimonial));
});

export const updateTestimonial = asyncHandler(async (req, res) => {
    const testimonial = await TestimonialService.updateTestimonial(req.params.id, req.body);
    res.json(new ApiResponse(200, "Updated Successfully", testimonial));
});

export const deleteTestimonial = asyncHandler(async (req, res) => {
    await TestimonialService.deleteTestimonial(req.params.id);
    res.json(new ApiResponse(200, "Deleted Successfully"));
});
