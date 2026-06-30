import Blog from "./blog.model.js";

export const createBlog = async (data) => {
  return await Blog.create(data);
};

export const getBlogs = async () => {
  return await Blog.find({ isDeleted: false }).sort({ createdAt: -1 });
};

export const getBlogById = async (id) => {
  return await Blog.findOne({ _id: id, isDeleted: false });
};

export const updateBlog = async (id, data) => {
  return await Blog.findByIdAndUpdate(id, data, {
    new: true,
  });
};

export const deleteBlog = async (id) => {
  return await Blog.findByIdAndDelete(id);
};
