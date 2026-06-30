import * as CategoryService from "./category.service.js";
import asyncHandler from "../../utils/asyncHandler.js";
import ApiResponse from "../../utils/ApiResponse.js";

export const createCategory = asyncHandler(async (req, res) => {
    const category = await CategoryService.createCategory(req.body);
    res.status(201).json(new ApiResponse(201, "Category Created", category));
});

export const getCategories = asyncHandler(async (req, res) => {
    const categories = await CategoryService.getCategories();
    res.json(new ApiResponse(200, "Categories fetched successfully", categories));
});

export const updateCategory = asyncHandler(async (req, res) => {
    const category = await CategoryService.updateCategory(req.params.id, req.body);
    res.json(new ApiResponse(200, "Updated Successfully", category));
});

export const deleteCategory = asyncHandler(async (req, res) => {
    await CategoryService.deleteCategory(req.params.id);
    res.json(new ApiResponse(200, "Deleted Successfully"));
});
