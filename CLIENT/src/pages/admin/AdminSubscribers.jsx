import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./AdminPages.css";

const AdminSubscribers = () => {
  const [subscribers, setSubscribers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const apiBase =
    import.meta.env.VITE_API_URL ||
    (import.meta.env.PROD
      ? "https://yoga-1-ljfd.onrender.com/api/v1"
      : "http://localhost:5000/api/v1");

  useEffect(() => {
    const fetchSubscribers = async () => {
      setLoading(true);
      setError("");

      try {
        const token = localStorage.getItem("adminToken");
        if (!token) throw new Error("Not authenticated");

        const response = await axios.get(
          `${apiBase}/newsletter?isSubscribed=true`,
          {
            headers: { Authorization: `Bearer ${token}` },
          },
        );

        setSubscribers(response.data?.data?.subscribers || []);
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
            "Unable to load subscribers.",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchSubscribers();
  }, [apiBase, navigate]);

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <h1>Subscribers</h1>
        <p>Manage newsletter subscribers from the website.</p>
      </div>

      {error && <div className="admin-alert error">{error}</div>}

      <div className="admin-card">
        {loading ? (
          <div className="admin-loading">Loading subscribers...</div>
        ) : subscribers.length === 0 ? (
          <div className="admin-empty">No active subscribers found.</div>
        ) : (
          <div className="table-responsive">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Email</th>
                  <th>Name</th>
                  <th>Subscribed</th>
                  <th>Active</th>
                </tr>
              </thead>
              <tbody>
                {subscribers.map((subscriber) => (
                  <tr key={subscriber._id}>
                    <td>{subscriber.email}</td>
                    <td>{subscriber.name || "-"}</td>
                    <td>
                      {subscriber.subscribedAt
                        ? new Date(subscriber.subscribedAt).toLocaleDateString()
                        : "-"}
                    </td>
                    <td>{subscriber.isSubscribed ? "Yes" : "No"}</td>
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

export default AdminSubscribers;
