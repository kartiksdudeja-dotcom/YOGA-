import { useState } from "react";
import axios from "axios";
import {
  Calendar,
  User,
  Mail,
  Phone,
  Heart,
  MessageSquare,
} from "lucide-react";
import "./Appointments.css";

const Appointments = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    timeSlot: "",
    sessionType: "Consultation",
    healthCondition: "",
    message: "",
  });

  const [status, setStatus] = useState({ type: "", message: "" });
  const [loading, setLoading] = useState(false);
  const apiBase =
    import.meta.env.VITE_API_URL ||
    (import.meta.env.PROD
      ? "https://yoga-1-ljfd.onrender.com/api/v1"
      : "http://localhost:5000/api/v1");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: "", message: "" });

    try {
      const response = await axios.post(`${apiBase}/appointments`, formData);
      setStatus({
        type: "success",
        message:
          response.data?.message ||
          "Your appointment request has been submitted! We will contact you shortly to confirm.",
      });
      setFormData({
        name: "",
        email: "",
        phone: "",
        date: "",
        timeSlot: "",
        sessionType: "Consultation",
        healthCondition: "",
        message: "",
      });
    } catch (err) {
      setStatus({
        type: "error",
        message:
          err.response?.data?.message ||
          err.message ||
          "Unable to submit appointment. Please try again later.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="appointments-page animate-fade-in">
      <section className="page-header">
        <div className="container text-center">
          <h1>Book a Session</h1>
          <p>
            Start your holistic healing journey with our certified yoga
            therapists.
          </p>
        </div>
      </section>

      <section className="section bg-light">
        <div className="container booking-container">
          <div className="booking-info">
            <h2>Why Book With Us?</h2>
            <p>
              Our Trikaya Yoga Program integrates the three pillars of
              existence—body, mind, and soul. Whether you are dealing with
              chronic pain, stress, or just want to improve your flexibility, we
              tailor every session to your unique needs.
            </p>

            <ul className="benefits-list">
              <li>
                <Heart className="text-primary" size={20} /> Personalized
                Therapy Plans
              </li>
              <li>
                <Heart className="text-primary" size={20} /> Certified Medical &
                Yoga Experts
              </li>
              <li>
                <Heart className="text-primary" size={20} /> Holistic
                Body-Mind-Soul approach
              </li>
            </ul>

            <div className="card contact-card mt-lg">
              <h3>Need Help?</h3>
              <p>
                If you have any questions before booking, feel free to reach out
                to our team.
              </p>
              <div className="contact-detail">
                <Phone size={16} /> <span>+91 98765 43210</span>
              </div>
              <div className="contact-detail">
                <Mail size={16} /> <span>info@trikayayoga.com</span>
              </div>
            </div>
          </div>

          <div className="booking-form-wrapper card">
            <h2 className="mb-md">Appointment Form</h2>

            {status.message && (
              <div className={`alert alert-${status.type}`}>
                {status.message}
              </div>
            )}

            <form onSubmit={handleSubmit} className="booking-form">
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Full Name</label>
                  <div className="input-with-icon">
                    <User size={18} className="input-icon" />
                    <input
                      type="text"
                      name="name"
                      className="form-input"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Email</label>
                  <div className="input-with-icon">
                    <Mail size={18} className="input-icon" />
                    <input
                      type="email"
                      name="email"
                      className="form-input"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Phone Number</label>
                  <div className="input-with-icon">
                    <Phone size={18} className="input-icon" />
                    <input
                      type="tel"
                      name="phone"
                      className="form-input"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Session Type</label>
                  <select
                    name="sessionType"
                    className="form-input"
                    value={formData.sessionType}
                    onChange={handleChange}
                  >
                    <option value="Consultation">Initial Consultation</option>
                    <option value="Yoga Session">Private Yoga Session</option>
                    <option value="Health Assessment">Health Assessment</option>
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Preferred Date</label>
                  <div className="input-with-icon">
                    <Calendar size={18} className="input-icon" />
                    <input
                      type="date"
                      name="date"
                      className="form-input"
                      value={formData.date}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Time Slot</label>
                  <select
                    name="timeSlot"
                    className="form-input"
                    value={formData.timeSlot}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select a time</option>
                    <option value="09:00 AM">09:00 AM - 10:00 AM</option>
                    <option value="11:00 AM">11:00 AM - 12:00 PM</option>
                    <option value="02:00 PM">02:00 PM - 03:00 PM</option>
                    <option value="05:00 PM">05:00 PM - 06:00 PM</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">
                  Health Condition (Optional)
                </label>
                <div className="input-with-icon">
                  <Heart size={18} className="input-icon" />
                  <input
                    type="text"
                    name="healthCondition"
                    placeholder="e.g. Back Pain, Anxiety"
                    className="form-input"
                    value={formData.healthCondition}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Additional Message</label>
                <div
                  className="input-with-icon"
                  style={{ alignItems: "flex-start" }}
                >
                  <MessageSquare
                    size={18}
                    className="input-icon"
                    style={{ top: "15px" }}
                  />
                  <textarea
                    name="message"
                    rows="4"
                    className="form-input"
                    style={{ paddingLeft: "40px" }}
                    value={formData.message}
                    onChange={handleChange}
                  ></textarea>
                </div>
              </div>

              <button
                type="submit"
                className="btn btn-primary btn-large"
                style={{ width: "100%" }}
                disabled={loading}
              >
                {loading ? "Submitting..." : "Book Appointment"}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Appointments;
