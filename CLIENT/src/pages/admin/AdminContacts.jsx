import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./AdminPages.css";

const AdminContacts = () => {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const apiBase =
    import.meta.env.VITE_API_URL ||
    (import.meta.env.PROD
      ? "https://yoga-1-ljfd.onrender.com/api/v1"
      : "http://localhost:5000/api/v1");

  useEffect(() => {
    const fetchContacts = async () => {
      setLoading(true);
      setError("");

      try {
        const token = localStorage.getItem("adminToken");
        if (!token) throw new Error("Not authenticated");

        const response = await axios.get(`${apiBase}/contact`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        setContacts(response.data?.data?.contacts || []);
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
            "Unable to load messages.",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchContacts();
  }, [apiBase, navigate]);

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <h1>Messages</h1>
        <p>Review messages sent through the contact form.</p>
      </div>

      {error && <div className="admin-alert error">{error}</div>}

      <div className="admin-card">
        {loading ? (
          <div className="admin-loading">Loading messages...</div>
        ) : contacts.length === 0 ? (
          <div className="admin-empty">No messages found.</div>
        ) : (
          <div className="table-responsive">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Subject</th>
                  <th>Status</th>
                  <th>Received</th>
                </tr>
              </thead>
              <tbody>
                {contacts.map((contact) => (
                  <tr key={contact._id}>
                    <td>{contact.name}</td>
                    <td>{contact.email}</td>
                    <td>{contact.subject || "-"}</td>
                    <td>{contact.status || "New"}</td>
                    <td>
                      {contact.createdAt
                        ? new Date(contact.createdAt).toLocaleDateString()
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

export default AdminContacts;
