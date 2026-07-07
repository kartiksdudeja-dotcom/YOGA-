import { useState, useEffect } from "react";
import { Users, Eye, FileText, Calendar as CalendarIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Dashboard.css";

const Dashboard = () => {
  const [stats, setStats] = useState({});
  const [latestContacts, setLatestContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const apiBase =
    import.meta.env.VITE_API_URL ||
    (import.meta.env.PROD
      ? "https://yoga-1-ljfd.onrender.com/api/v1"
      : "http://localhost:5000/api/v1");

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError("");

      try {
        const token = localStorage.getItem("adminToken");
        if (!token) {
          throw new Error("Not authenticated. Please log in.");
        }

        const headers = { Authorization: `Bearer ${token}` };

        const [statsRes, contactsRes] = await Promise.all([
          axios.get(`${apiBase}/dashboard/stats`, { headers }),
          axios.get(`${apiBase}/dashboard/latest-contacts?limit=5`, {
            headers,
          }),
        ]);

        setStats(statsRes.data?.data || {});
        setLatestContacts(
          contactsRes.data?.data?.contacts || contactsRes.data?.data || [],
        );
      } catch (err) {
        const status = err.response?.status;
        const message =
          err.response?.data?.message ||
          err.message ||
          "Unable to load dashboard.";

        if (status === 401 || status === 403) {
          localStorage.removeItem("adminToken");
          navigate("/admin/login");
          return;
        }

        setError(message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [apiBase, navigate]);

  const totalBlogs = stats.blogs?.published ?? 0;
  const totalContacts = stats.contacts?.total ?? 0;
  const totalSubscribers = stats.newsletter?.active ?? 0;
  const upcomingEvents = stats.events?.upcoming ?? 0;

  return (
    <div className="admin-dashboard animate-fade-in">
      <div className="dashboard-header">
        <h1>Dashboard Overview</h1>
        <p>Welcome back! Here's what's happening with Trikaya Yoga today.</p>
      </div>

      {error && <div className="error-alert">{error}</div>}

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon bg-primary-light">
            <Eye size={24} color="white" />
          </div>
          <div className="stat-info">
            <h3>Published Blogs</h3>
            <p className="stat-value">
              {loading ? "Loading..." : totalBlogs.toLocaleString()}
            </p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon bg-success">
            <CalendarIcon size={24} color="white" />
          </div>
          <div className="stat-info">
            <h3>Upcoming Events</h3>
            <p className="stat-value">
              {loading ? "Loading..." : upcomingEvents.toLocaleString()}
            </p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon bg-warning">
            <Users size={24} color="white" />
          </div>
          <div className="stat-info">
            <h3>Active Subscribers</h3>
            <p className="stat-value">
              {loading ? "Loading..." : totalSubscribers.toLocaleString()}
            </p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon bg-info">
            <FileText size={24} color="white" />
          </div>
          <div className="stat-info">
            <h3>Total Contacts</h3>
            <p className="stat-value">
              {loading ? "Loading..." : totalContacts.toLocaleString()}
            </p>
          </div>
        </div>
      </div>

      <div className="dashboard-sections">
        <div className="dashboard-card recent-appointments">
          <h2>Recent Contacts</h2>
          <div className="table-responsive">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Subject</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {latestContacts.length > 0 ? (
                  latestContacts.map((contact) => (
                    <tr key={contact._id}>
                      <td>{contact.name}</td>
                      <td>{contact.email}</td>
                      <td>{contact.subject}</td>
                      <td>
                        <span
                          className={`badge ${contact.status === "New" ? "badge-success" : "badge-warning"}`}
                        >
                          {contact.status || "Unknown"}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4">
                      {loading
                        ? "Loading recent contacts..."
                        : "No recent contacts found."}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
