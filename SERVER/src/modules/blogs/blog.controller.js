import * as BlogService from "./blog.service.js";
import asyncHandler from "../../utils/asyncHandler.js";
import ApiResponse from "../../utils/ApiResponse.js";
import { uploadToCloudinary } from "../../utils/cloudinary.js";
import generateSlug from "../../utils/generateSlug.js";

export const createBlog = asyncHandler(async (req, res) => {
  let coverImage = "";

  // If a file was uploaded, push it to Cloudinary
  if (req.file) {
    const result = await uploadToCloudinary(req.file.buffer, "trikaya/blogs");
    coverImage = result.url;
  }

  const status = req.body.status || "Draft";
  const publishedAt = status === "Published" ? new Date() : undefined;
  const tags = req.body.tags
    ? Array.isArray(req.body.tags)
      ? req.body.tags
      : req.body.tags
          .split(",")
          .map((tag) => tag.trim())
          .filter(Boolean)
    : [];
  const author = req.body.author || req.founder?.name || "Trikaya Yoga";
  const slug = generateSlug(req.body.title || req.body.slug || "untitled");

  const blog = await BlogService.createBlog({
    ...req.body,
    tags,
    slug,
    coverImage,
    author,
    createdBy: req.founder?.id,
    publishedAt,
  });

  res.status(201).json(new ApiResponse(201, "Blog created successfully", blog));
});

export const getBlogs = asyncHandler(async (req, res) => {
  const blogs = await BlogService.getBlogs();
  res.json(new ApiResponse(200, "Blogs fetched successfully", blogs));
});

export const getBlog = asyncHandler(async (req, res) => {
  const blog = await BlogService.getBlogById(req.params.id);
  res.json(new ApiResponse(200, "Blog fetched successfully", blog));
});

export const updateBlog = asyncHandler(async (req, res) => {
  let updateData = { ...req.body };

  if (req.file) {
    const result = await uploadToCloudinary(req.file.buffer, "trikaya/blogs");
    updateData.coverImage = result.url;
  }

  updateData.updatedBy = req.founder?.id;

  const blog = await BlogService.updateBlog(req.params.id, updateData);
  res.json(new ApiResponse(200, "Blog updated", blog));
});

export const deleteBlog = asyncHandler(async (req, res) => {
  await BlogService.deleteBlog(req.params.id);
  res.json(new ApiResponse(200, "Blog deleted"));
});
