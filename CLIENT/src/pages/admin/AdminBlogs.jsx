import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./AdminPages.css";

const defaultForm = {
  title: "",
  excerpt: "",
  content: "",
  category: "Health",
  tags: "",
  author: "Trikaya Yoga",
  imageAlt: "",
  status: "Published",
};

const AdminBlogs = () => {
  const [blogs, setBlogs] = useState([]);
  const [formData, setFormData] = useState(defaultForm);
  const [coverImage, setCoverImage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  const apiBase =
    import.meta.env.VITE_API_URL ||
    (import.meta.env.PROD
      ? "https://yoga-1-ljfd.onrender.com/api/v1"
      : "http://localhost:5000/api/v1");

  const fetchBlogs = async () => {
    setLoading(true);
    setError("");

    try {
      const token = localStorage.getItem("adminToken");
      if (!token) throw new Error("Not authenticated");

      const response = await axios.get(`${apiBase}/blogs`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setBlogs(response.data?.data || []);
    } catch (err) {
      const status = err.response?.status;
      if (status === 401 || status === 403) {
        localStorage.removeItem("adminToken");
        navigate("/admin/login");
        return;
      }
      setError(
        err.response?.data?.message || err.message || "Unable to load blogs.",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setCoverImage(e.target.files?.[0] || null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    setMessage("");

    try {
      const token = localStorage.getItem("adminToken");
      if (!token) throw new Error("Not authenticated");

      const payload = new FormData();
      payload.append("title", formData.title);
      payload.append("excerpt", formData.excerpt);
      payload.append("content", formData.content);
      payload.append("category", formData.category);
      payload.append("tags", formData.tags);
      payload.append("author", formData.author);
      payload.append("imageAlt", formData.imageAlt);
      payload.append("status", formData.status);
      if (coverImage) payload.append("coverImage", coverImage);

      await axios.post(`${apiBase}/blogs`, payload, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      setMessage("Blog created successfully.");
      setFormData(defaultForm);
      setCoverImage(null);
      fetchBlogs();
    } catch (err) {
      const status = err.response?.status;
      if (status === 401 || status === 403) {
        localStorage.removeItem("adminToken");
        navigate("/admin/login");
        return;
      }
      setError(
        err.response?.data?.message || err.message || "Unable to create blog.",
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <h1>Blogs</h1>
        <p>Publish blog posts with images that appear on the public website.</p>
      </div>

      {(error || message) && (
        <div className={`admin-alert ${error ? "error" : "success"}`}>
          {error || message}
        </div>
      )}

      <div className="admin-card admin-create-card">
        <h2>Create New Blog</h2>
        <form className="admin-form" onSubmit={handleSubmit}>
          <div className="admin-form-grid">
            <div className="form-group">
              <label>Title</label>
              <input
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="form-input"
                required
              />
            </div>
            <div className="form-group">
              <label>Category</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="form-input"
                required
              >
                <option>Health</option>
                <option>Yoga</option>
                <option>Wellness</option>
                <option>Meditation</option>
                <option>Nutrition</option>
              </select>
            </div>
            <div className="form-group">
              <label>Status</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="form-input"
              >
                <option>Published</option>
                <option>Draft</option>
              </select>
            </div>
            <div className="form-group">
              <label>Author</label>
              <input
                name="author"
                value={formData.author}
                onChange={handleChange}
                className="form-input"
              />
            </div>
            <div className="form-group full-width">
              <label>Excerpt</label>
              <textarea
                name="excerpt"
                value={formData.excerpt}
                onChange={handleChange}
                className="form-input"
                rows={3}
                required
              />
            </div>
            <div className="form-group full-width">
              <label>Content</label>
              <textarea
                name="content"
                value={formData.content}
                onChange={handleChange}
                className="form-input"
                rows={5}
                required
              />
            </div>
            <div className="form-group">
              <label>Tags (comma separated)</label>
              <input
                name="tags"
                value={formData.tags}
                onChange={handleChange}
                className="form-input"
              />
            </div>
            <div className="form-group">
              <label>Image Alt Text</label>
              <input
                name="imageAlt"
                value={formData.imageAlt}
                onChange={handleChange}
                className="form-input"
              />
            </div>
            <div className="form-group full-width">
              <label>Cover Image</label>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="form-input"
              />
              {coverImage && (
                <p className="file-note">Selected file: {coverImage.name}</p>
              )}
            </div>
          </div>

          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? "Publishing..." : "Publish Blog"}
          </button>
        </form>
      </div>

      <div className="admin-card admin-table-card">
        <h2>Blog Posts</h2>
        {loading ? (
          <div className="admin-loading">Loading blog posts...</div>
        ) : blogs.length === 0 ? (
          <div className="admin-empty">No blog posts found.</div>
        ) : (
          <div className="table-responsive">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Category</th>
                  <th>Status</th>
                  <th>Author</th>
                  <th>Published</th>
                </tr>
              </thead>
              <tbody>
                {blogs.map((blog) => (
                  <tr key={blog._id}>
                    <td>{blog.title}</td>
                    <td>{blog.category}</td>
                    <td>{blog.status}</td>
                    <td>{blog.author || "Trikaya Yoga"}</td>
                    <td>
                      {blog.publishedAt
                        ? new Date(blog.publishedAt).toLocaleDateString()
                        : "-"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminBlogs;
