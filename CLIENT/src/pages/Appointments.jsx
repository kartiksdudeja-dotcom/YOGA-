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

const stepLabels = ["Contact", "Session", "Review"];
const sessionOptions = [
  { value: "Consultation", label: "Initial Consultation" },
  { value: "Yoga Session", label: "Private Yoga Session" },
  { value: "Health Assessment", label: "Health Assessment" },
  { value: "Group Class", label: "Group Class" },
];
const timeSlots = [
  "09:00 AM",
  "11:00 AM",
  "02:00 PM",
  "05:00 PM",
];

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

  const [step, setStep] = useState(1);
  const [status, setStatus] = useState({ type: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const apiBase =
    import.meta.env.VITE_API_URL ||
    (import.meta.env.PROD
      ? "https://yoga-1-ljfd.onrender.com/api/v1"
      : "http://localhost:5000/api/v1");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const canContinue = () => {
    if (step === 1) {
      return formData.name && formData.email && formData.phone;
    }
    if (step === 2) {
      return formData.date && formData.timeSlot && formData.sessionType;
    }
    return true;
  };

  const resetForm = () => {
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
    setStep(1);
    setSubmitted(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (step < 3) {
      setStep((prev) => prev + 1);
      return;
    }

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
      setSubmitted(true);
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
      <section className="page-header booking-hero">
        <div className="container header-grid">
          <div>
            <span className="eyebrow">Book a Class</span>
            <h1>Reserve your personalized Trikaya Yoga session.</h1>
            <p>
              Choose a date, share your goals, and our certified therapists will
              create a tailored plan that balances body, mind, and breath.
            </p>
          </div>

          <div className="hero-card card">
            <div className="hero-card-top">
              <h2>Fast booking process</h2>
              <p>3 steps to schedule your first healing session.</p>
            </div>
            <div className="hero-card-stat">
              <strong>97%</strong>
              <span>Appointment approvals</span>
            </div>
            <div className="hero-card-stat">
              <strong>4.9/5</strong>
              <span>Client satisfaction score</span>
            </div>
            <div className="hero-card-stat">
              <strong>Appointments</strong>
              <span>Confirmed within 24 hours</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-light">
        <div className="container booking-shell">
          <div className="booking-panel card booking-card">
            <div className="stepper">
              {stepLabels.map((label, index) => (
                <div key={label} className={`step ${step === index + 1 ? "active" : ""}`}>
                  <div className="step-number">{index + 1}</div>
                  <span>{label}</span>
                </div>
              ))}
            </div>

            <div className="booking-card-body">
              <div className="booking-card-header">
                <div>
                  <p className="eyebrow">Step {step}</p>
                  <h2>{step === 1 ? "Your contact details" : step === 2 ? "Session details" : "Confirm your booking"}</h2>
                </div>
                <div className="booking-card-tag">{step}/3</div>
              </div>

              {status.message && (
                <div className={`alert alert-${status.type}`}>
                  {status.message}
                </div>
              )}

              {submitted ? (
                <div className="confirmation-panel">
                  <h3>Booking received</h3>
                  <p>
                    Your session request is with our team. We will reach out to
                    confirm your appointment and next steps.
                  </p>
                  <button className="btn btn-primary" onClick={resetForm}>
                    Book another session
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="booking-form">
                  {step === 1 && (
                    <>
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

                      <div className="form-group">
                        <label className="form-label">Phone</label>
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
                    </>
                  )}

                  {step === 2 && (
                    <>
                      <div className="form-group">
                        <label className="form-label">Session Type</label>
                        <select
                          name="sessionType"
                          className="form-input"
                          value={formData.sessionType}
                          onChange={handleChange}
                        >
                          {sessionOptions.map((option) => (
                            <option key={option.value} value={option.value}>
                              {option.label}
                            </option>
                          ))}
                        </select>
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
                            <option value="">Pick a time</option>
                            {timeSlots.map((slot) => (
                              <option key={slot} value={slot}>
                                {slot}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="form-group">
                        <label className="form-label">Health Condition</label>
                        <div className="input-with-icon">
                          <Heart size={18} className="input-icon" />
                          <input
                            type="text"
                            name="healthCondition"
                            className="form-input"
                            placeholder="e.g. back pain, stress"
                            value={formData.healthCondition}
                            onChange={handleChange}
                          />
                        </div>
                      </div>
                    </>
                  )}

                  {step === 3 && (
                    <>
                      <div className="review-grid">
                        <div>
                          <strong>Full Name</strong>
                          <p>{formData.name || "—"}</p>
                        </div>
                        <div>
                          <strong>Email</strong>
                          <p>{formData.email || "—"}</p>
                        </div>
                        <div>
                          <strong>Phone</strong>
                          <p>{formData.phone || "—"}</p>
                        </div>
                        <div>
                          <strong>Session</strong>
                          <p>{formData.sessionType}</p>
                        </div>
                        <div>
                          <strong>Date</strong>
                          <p>{formData.date || "—"}</p>
                        </div>
                        <div>
                          <strong>Time</strong>
                          <p>{formData.timeSlot || "—"}</p>
                        </div>
                      </div>

                      <div className="form-group">
                        <label className="form-label">Notes for the team</label>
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
                            placeholder="Tell us what you want to focus on."
                          />
                        </div>
                      </div>
                    </>
                  )}

                  <div className="form-actions">
                    <button
                      type="button"
                      className="btn btn-outline"
                      onClick={() => setStep((prev) => Math.max(prev - 1, 1))}
                      disabled={step === 1 || loading}
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      className="btn btn-primary"
                      disabled={!canContinue() || loading}
                    >
                      {step < 3
                        ? "Next"
                        : loading
                        ? "Confirming..."
                        : "Confirm Booking"}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

          <aside className="booking-aside">
            <div className="card aside-card">
              <h3>How it works</h3>
              <ul className="aside-list">
                <li>Choose a date and time that fits your schedule.</li>
                <li>Share your health goals and any existing conditions.</li>
                <li>Our team confirms your session within 24 hours.</li>
              </ul>
            </div>

            <div className="card aside-card">
              <h3>Why book now?</h3>
              <ul className="aside-list">
                <li>Personalized yoga plans for injury recovery.</li>
                <li>Flexible session types for every lifestyle.</li>
                <li>Expert guidance with compassionate support.</li>
              </ul>
            </div>

            <div className="card contact-card">
              <h3>Need help?</h3>
              <p>If you have any questions before booking, reach out to our team.</p>
              <div className="contact-detail">
                <Phone size={16} /> <span>+91 98765 43210</span>
              </div>
              <div className="contact-detail">
                <Mail size={16} /> <span>info@trikayayoga.com</span>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
};

export default Appointments;
