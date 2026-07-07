import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./AdminPages.css";

const AdminAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const apiBase =
    import.meta.env.VITE_API_URL ||
    (import.meta.env.PROD
      ? "https://yoga-1-ljfd.onrender.com/api/v1"
      : "http://localhost:5000/api/v1");

  useEffect(() => {
    const fetchAppointments = async () => {
      setLoading(true);
      setError("");

      try {
        const token = localStorage.getItem("adminToken");
        if (!token) throw new Error("Not authenticated");

        const response = await axios.get(`${apiBase}/appointments`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        setAppointments(response.data?.data?.appointments || []);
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
            "Unable to load appointments.",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchAppointments();
  }, [apiBase, navigate]);

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <h1>Appointments</h1>
        <p>Review sessions booked through the Trikaya Yoga website.</p>
      </div>

      {error && <div className="admin-alert error">{error}</div>}

      <div className="admin-card">
        {loading ? (
          <div className="admin-loading">Loading appointments...</div>
        ) : appointments.length === 0 ? (
          <div className="admin-empty">No appointments found yet.</div>
        ) : (
          <div className="table-responsive">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Date</th>
                  <th>Time Slot</th>
                  <th>Session Type</th>
                  <th>Health Condition</th>
                </tr>
              </thead>
              <tbody>
                {appointments.map((appointment) => (
                  <tr key={appointment._id}>
                    <td>{appointment.name}</td>
                    <td>{appointment.email}</td>
                    <td>{appointment.phone}</td>
                    <td>
                      {appointment.date
                        ? new Date(appointment.date).toLocaleDateString()
                        : "N/A"}
                    </td>
                    <td>{appointment.timeSlot || "-"}</td>
                    <td>{appointment.sessionType || "-"}</td>
                    <td>{appointment.healthCondition || "-"}</td>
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

export default AdminAppointments;
