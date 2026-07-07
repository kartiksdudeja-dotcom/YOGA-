import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./AdminPages.css";

const defaultForm = {
  name: "",
  englishName: "",
  poseType: "",
  difficulty: "Beginner",
  benefit: "",
  description: "",
  youtubeLink: "",
  status: "Published",
};

const AdminYoga = () => {
  const [poses, setPoses] = useState([]);
  const [formData, setFormData] = useState(defaultForm);
  const [coverImage, setCoverImage] = useState(null);
  const [selectedPose, setSelectedPose] = useState(null);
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

  const fetchPoses = async () => {
    setLoading(true);
    setError("");

    try {
      const token = localStorage.getItem("adminToken");
      if (!token) throw new Error("Not authenticated");

      const response = await axios.get(`${apiBase}/yoga`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setPoses(response.data?.data || []);
    } catch (err) {
      const status = err.response?.status;
      if (status === 401 || status === 403) {
        localStorage.removeItem("adminToken");
        navigate("/admin/login");
        return;
      }
      setError(
        err.response?.data?.message ||
          err.message ||
          "Unable to load yoga poses.",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPoses();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setCoverImage(e.target.files?.[0] || null);
  };

  const resetForm = () => {
    setSelectedPose(null);
    setFormData(defaultForm);
    setCoverImage(null);
    setMessage("");
    setError("");
  };

  const handleEdit = (pose) => {
    setSelectedPose(pose);
    setFormData({
      name: pose.name || "",
      englishName: pose.englishName || "",
      poseType: pose.poseType || "",
      difficulty: pose.difficulty || "Beginner",
      benefit: Array.isArray(pose.benefits)
        ? pose.benefits[0] || ""
        : pose.benefits || "",
      description: pose.description || "",
      youtubeLink: pose.youtubeLinks?.[0] || "",
      status: pose.status || "Published",
    });
    setCoverImage(null);
    setMessage("");
    setError("");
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
      payload.append("name", formData.name);
      payload.append("englishName", formData.englishName);
      payload.append("poseType", formData.poseType);
      payload.append("difficulty", formData.difficulty);
      payload.append("benefits", formData.benefit);
      payload.append("description", formData.description);
      payload.append("status", formData.status);
      if (formData.youtubeLink)
        payload.append("youtubeLinks", formData.youtubeLink);
      if (coverImage) payload.append("coverImage", coverImage);

      const headers = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "multipart/form-data",
      };

      if (selectedPose) {
        await axios.put(`${apiBase}/yoga/${selectedPose._id}`, payload, {
          headers,
        });
        setMessage("Yoga pose updated successfully.");
      } else {
        await axios.post(`${apiBase}/yoga`, payload, { headers });
        setMessage("Yoga pose added successfully.");
      }

      resetForm();
      fetchPoses();
    } catch (err) {
      const status = err.response?.status;
      if (status === 401 || status === 403) {
        localStorage.removeItem("adminToken");
        navigate("/admin/login");
        return;
      }
      setError(
        err.response?.data?.message ||
          err.message ||
          "Unable to save yoga pose.",
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <h1>Yoga Library Manager</h1>
        <p>
          Manage pose thumbnails and tutorial links for the public yoga library.
        </p>
      </div>

      {(error || message) && (
        <div className={`admin-alert ${error ? "error" : "success"}`}>
          {error || message}
        </div>
      )}

      <div className="admin-card admin-create-card">
        <h2>{selectedPose ? "Edit Yoga Pose" : "Add Yoga Pose"}</h2>
        <form className="admin-form" onSubmit={handleSubmit}>
          <div className="admin-form-grid">
            <div className="form-group">
              <label>Name</label>
              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="form-input"
                required
              />
            </div>
            <div className="form-group">
              <label>English Name</label>
              <input
                name="englishName"
                value={formData.englishName}
                onChange={handleChange}
                className="form-input"
              />
            </div>
            <div className="form-group">
              <label>Pose Type</label>
              <input
                name="poseType"
                value={formData.poseType}
                onChange={handleChange}
                className="form-input"
              />
            </div>
            <div className="form-group">
              <label>Difficulty</label>
              <select
                name="difficulty"
                value={formData.difficulty}
                onChange={handleChange}
                className="form-input"
              >
                <option>Beginner</option>
                <option>Intermediate</option>
                <option>Advanced</option>
              </select>
            </div>
            <div className="form-group full-width">
              <label>Benefit</label>
              <textarea
                name="benefit"
                value={formData.benefit}
                onChange={handleChange}
                className="form-input"
                rows={2}
              />
            </div>
            <div className="form-group full-width">
              <label>Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                className="form-input"
                rows={3}
              />
            </div>
            <div className="form-group">
              <label>YouTube Tutorial Link</label>
              <input
                name="youtubeLink"
                value={formData.youtubeLink}
                onChange={handleChange}
                className="form-input"
                placeholder="https://www.youtube.com/watch?v=..."
              />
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
            <div className="form-group full-width">
              <label>Thumbnail / Cover Image</label>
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

          <div className="admin-form-actions">
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? "Saving..." : selectedPose ? "Update Pose" : "Add Pose"}
            </button>
            {selectedPose && (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={resetForm}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="admin-card admin-table-card">
        <h2>Yoga Poses</h2>
        {loading ? (
          <div className="admin-loading">Loading yoga poses...</div>
        ) : poses.length === 0 ? (
          <div className="admin-empty">No yoga poses found.</div>
        ) : (
          <div className="table-responsive">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Type</th>
                  <th>Difficulty</th>
                  <th>Status</th>
                  <th>Video</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {poses.map((pose) => (
                  <tr key={pose._id}>
                    <td>{pose.name}</td>
                    <td>{pose.poseType || pose.category?.name || "-"}</td>
                    <td>{pose.difficulty}</td>
                    <td>{pose.status}</td>
                    <td>{pose.youtubeLinks?.[0] ? "Yes" : "No"}</td>
                    <td>
                      <button
                        type="button"
                        className="btn btn-link"
                        onClick={() => handleEdit(pose)}
                      >
                        Edit
                      </button>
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

export default AdminYoga;
