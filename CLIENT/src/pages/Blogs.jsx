import { useEffect, useState } from "react";
import axios from "axios";
import { Clock, Tag } from "lucide-react";
import "./Blogs.css";

const Blogs = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const apiBase =
    import.meta.env.VITE_API_URL ||
    (import.meta.env.PROD
      ? "https://yoga-1-ljfd.onrender.com/api/v1"
      : "http://localhost:5000/api/v1");

  useEffect(() => {
    const fetchBlogs = async () => {
      setLoading(true);
      setError("");
      try {
        const response = await axios.get(`${apiBase}/blogs`);
        const published =
          response.data?.data?.filter((post) => post.status === "Published") ||
          [];
        setBlogs(published);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            err.message ||
            "Unable to load blog posts at this time.",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, [apiBase]);

  return (
    <div className="blogs-page animate-fade-in">
      <section className="page-header">
        <div className="container-text-center">
          <h1>Trikaya Yoga Blog</h1>
          <p>Read inspiring stories, yoga tips and health insights.</p>
        </div>
      </section>

      <section className="section bg-light">
        <div className="container blog-section-container">
          {loading ? (
            <div className="blog-status">Loading blog posts...</div>
          ) : error ? (
            <div className="blog-status error">{error}</div>
          ) : blogs.length === 0 ? (
            <div className="blog-status">
              No published blog posts available yet.
            </div>
          ) : (
            <div className="blogs-grid">
              {blogs.map((blog) => (
                <article key={blog._id} className="blog-card card">
                  {blog.coverImage ? (
                    <div className="blog-image-wrap">
                      <img
                        src={blog.coverImage}
                        alt={blog.imageAlt || blog.title}
                        className="blog-image"
                      />
                    </div>
                  ) : null}

                  <div className="blog-content">
                    <div className="blog-meta">
                      <span className="blog-category">
                        <Tag size={16} /> {blog.category}
                      </span>
                      <span className="blog-time">
                        <Clock size={16} /> {blog.readingTime || 3} min read
                      </span>
                    </div>
                    <h2 className="blog-title">{blog.title}</h2>
                    <p className="blog-excerpt">{blog.excerpt}</p>
                    <div className="blog-footer">
                      <span className="blog-author">
                        By {blog.author || "Trikaya Yoga"}
                      </span>
                      <span className="blog-date">
                        {blog.publishedAt
                          ? new Date(blog.publishedAt).toLocaleDateString()
                          : "Published"}
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Blogs;
