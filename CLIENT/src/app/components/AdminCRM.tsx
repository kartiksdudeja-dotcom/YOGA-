import { useState, useEffect, useRef } from "react";
import {
  Menu,
  X,
  Calendar,
  Users,
  Mail,
  Phone,
  CheckCircle2,
  Clock,
  AlertCircle,
  Trash2,
  Edit2,
  Eye,
  Filter,
  Search,
  Download,
  TrendingUp,
  BarChart3,
  MessageSquare,
  CalendarDays,
  Settings,
  LogOut,
  ChevronDown,
  Plus,
  Save,
  XCircle,
  BookOpen,
  PenLine,
  Upload,
  ImageIcon,
  Tag,
} from "lucide-react";

// API Base
const apiBase = (() => {
  const env = (import.meta as any).env || {};
  return (
    env.VITE_API_URL ||
    (env.PROD
      ? "https://yoga-1-ljfd.onrender.com/api/v1"
      : "http://localhost:5000/api/v1")
  );
})();

interface Appointment {
  _id: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  timeSlot: string;
  sessionType: string;
  status: "Pending" | "Confirmed" | "Cancelled" | "Completed" | "No-Show";
  healthCondition?: string;
  message?: string;
  adminNotes?: string;
  assignedTo?: string;
  createdAt: string;
}

interface Contact {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
  status?: "New" | "In Progress" | "Resolved";
  createdAt: string;
}

interface DashboardStats {
  totalAppointments?: number;
  pendingAppointments?: number;
  confirmedAppointments?: number;
  totalContacts?: number;
  totalSubscribers?: number;
  totalBlogs?: number;
}

interface Blog {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  imageUrl: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  status: string;
}

export default function AdminCRM({
  adminToken,
  onLogout,
  blogs: initialBlogs,
  onBlogDelete,
  onBlogPublish,
}: {
  adminToken: string;
  onLogout: () => void;
  blogs?: Blog[];
  onBlogDelete?: (id: string) => void;
  onBlogPublish?: (blog: Blog) => void;
}) {
  const [activeTab, setActiveTab] = useState<
    | "dashboard"
    | "appointments"
    | "contacts"
    | "newsletter"
    | "events"
    | "settings"
    | "blogs"
  >("dashboard");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Blogs state
  const [blogs, setBlogs] = useState<Blog[]>(initialBlogs || []);
  const [adminBlogTab, setAdminBlogTab] = useState<"list" | "new">("list");
  const [blogForm, setBlogForm] = useState({
    title: "",
    excerpt: "",
    content: "",
    author: "Priya Nair",
    category: "Wellness",
    imageUrl: "",
    readTime: "5 min read",
  });
  const [blogImagePreview, setBlogImagePreview] = useState<string>("");
  const [blogPublishLoading, setBlogPublishLoading] = useState(false);
  const [blogPublishError, setBlogPublishError] = useState("");
  const [blogPublishMessage, setBlogPublishMessage] = useState("");
  const blogFileRef = useRef<HTMLInputElement>(null);

  // Appointments state
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [appointmentsLoading, setAppointmentsLoading] = useState(false);
  const [appointmentsFilter, setAppointmentsFilter] = useState<
    "All" | "Pending" | "Confirmed" | "Completed" | "Cancelled"
  >("All");
  const [appointmentsSearch, setAppointmentsSearch] = useState("");
  const [selectedAppointment, setSelectedAppointment] =
    useState<Appointment | null>(null);
  const [appointmentEditStatus, setAppointmentEditStatus] = useState("");
  const [appointmentEditNotes, setAppointmentEditNotes] = useState("");

  // Contacts state
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [contactsLoading, setContactsLoading] = useState(false);
  const [contactsSearch, setContactsSearch] = useState("");
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);

  // Dashboard state
  const [dashboardStats, setDashboardStats] = useState<DashboardStats>({});
  const [dashboardLoading, setDashboardLoading] = useState(false);

  // Fetch appointments
  const fetchAppointments = async () => {
    setAppointmentsLoading(true);
    try {
      const response = await fetch(`${apiBase}/appointments`, {
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      if (!response.ok) throw new Error("Failed to fetch appointments");
      const json = await response.json();
      setAppointments(json?.data?.appointments || []);
    } catch (err) {
      console.error("Failed to fetch appointments:", err);
    } finally {
      setAppointmentsLoading(false);
    }
  };

  // Fetch contacts
  const fetchContacts = async () => {
    setContactsLoading(true);
    try {
      const response = await fetch(`${apiBase}/contacts`, {
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      if (!response.ok) throw new Error("Failed to fetch contacts");
      const json = await response.json();
      setContacts(json?.data?.contacts || []);
    } catch (err) {
      console.error("Failed to fetch contacts:", err);
    } finally {
      setContactsLoading(false);
    }
  };

  // Fetch dashboard stats
  const fetchDashboardStats = async () => {
    setDashboardLoading(true);
    try {
      const [dashResp, apptResp, contactResp] = await Promise.all([
        fetch(`${apiBase}/dashboard`, {
          headers: { Authorization: `Bearer ${adminToken}` },
        }),
        fetch(`${apiBase}/appointments`, {
          headers: { Authorization: `Bearer ${adminToken}` },
        }),
        fetch(`${apiBase}/contacts`, {
          headers: { Authorization: `Bearer ${adminToken}` },
        }),
      ]);

      const dashData = await dashResp.json();
      const apptData = await apptResp.json();
      const contactData = await contactResp.json();

      const appointments = apptData?.data?.appointments || [];
      const contacts = contactData?.data?.contacts || [];

      setDashboardStats({
        totalAppointments: appointments.length,
        pendingAppointments: appointments.filter(
          (a: Appointment) => a.status === "Pending",
        ).length,
        confirmedAppointments: appointments.filter(
          (a: Appointment) => a.status === "Confirmed",
        ).length,
        totalContacts: contacts.length,
        totalSubscribers: dashData?.data?.totalSubscribers || 0,
        totalBlogs: dashData?.data?.totalBlogs || 0,
      });
    } catch (err) {
      console.error("Failed to fetch dashboard stats:", err);
    } finally {
      setDashboardLoading(false);
    }
  };

  // Update appointment status
  const updateAppointmentStatus = async (
    appointmentId: string,
    newStatus: string,
    notes: string,
  ) => {
    try {
      const response = await fetch(`${apiBase}/appointments/${appointmentId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({ status: newStatus, adminNotes: notes }),
      });
      if (!response.ok) throw new Error("Failed to update appointment");
      fetchAppointments();
      setSelectedAppointment(null);
    } catch (err) {
      console.error("Failed to update appointment:", err);
    }
  };

  // Delete appointment
  const deleteAppointment = async (appointmentId: string) => {
    if (!confirm("Are you sure you want to delete this appointment?")) return;
    try {
      const response = await fetch(`${apiBase}/appointments/${appointmentId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      if (!response.ok) throw new Error("Failed to delete appointment");
      fetchAppointments();
      setSelectedAppointment(null);
    } catch (err) {
      console.error("Failed to delete appointment:", err);
    }
  };

  // Delete contact
  const deleteContact = async (contactId: string) => {
    if (!confirm("Are you sure you want to delete this contact?")) return;
    try {
      const response = await fetch(`${apiBase}/contacts/${contactId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      if (!response.ok) throw new Error("Failed to delete contact");
      fetchContacts();
      setSelectedContact(null);
    } catch (err) {
      console.error("Failed to delete contact:", err);
    }
  };

  // Filtered appointments
  const filteredAppointments = appointments
    .filter((a) =>
      appointmentsFilter === "All" ? true : a.status === appointmentsFilter,
    )
    .filter(
      (a) =>
        a.name.toLowerCase().includes(appointmentsSearch.toLowerCase()) ||
        a.email.toLowerCase().includes(appointmentsSearch.toLowerCase()) ||
        a.phone.includes(appointmentsSearch),
    );

  // Filtered contacts
  const filteredContacts = contacts.filter(
    (c) =>
      c.name.toLowerCase().includes(contactsSearch.toLowerCase()) ||
      c.email.toLowerCase().includes(contactsSearch.toLowerCase()) ||
      c.message.toLowerCase().includes(contactsSearch.toLowerCase()),
  );

  useEffect(() => {
    if (activeTab === "appointments") fetchAppointments();
    else if (activeTab === "contacts") fetchContacts();
    else if (activeTab === "dashboard") fetchDashboardStats();
  }, [activeTab]);

  const StatCard = ({ label, value, icon: Icon, color }: any) => (
    <div className="bg-white rounded-lg p-6 border border-border shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-muted-foreground font-medium">{label}</p>
          <p className="text-3xl font-bold text-foreground mt-2">{value}</p>
        </div>
        <div className={`p-3 rounded-lg ${color}`}>
          <Icon size={20} />
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-muted">
      {/* Sidebar */}
      <div
        className={`fixed md:relative w-64 h-full bg-white border-r border-border flex flex-col transition-all duration-300 z-40 ${
          mobileMenuOpen ? "left-0" : "-left-full md:left-0"
        }`}
      >
        <div className="p-6 border-b border-border">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">
                CRM
              </span>
            </div>
            <h1 className="text-lg font-bold text-foreground">Trikaya Admin</h1>
          </div>
          <p className="text-xs text-muted-foreground">Yoga Studio CRM</p>
        </div>

        <nav className="flex-1 overflow-y-auto p-4 space-y-2">
          {[
            { id: "dashboard", label: "Dashboard", icon: BarChart3 },
            { id: "appointments", label: "Appointments", icon: Calendar },
            { id: "contacts", label: "Leads/Contacts", icon: Users },
            { id: "newsletter", label: "Newsletter", icon: Mail },
            { id: "blogs", label: "Blog Manager", icon: BookOpen },
            { id: "events", label: "Events", icon: CalendarDays },
            { id: "settings", label: "Settings", icon: Settings },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => {
                setActiveTab(id as any);
                setMobileMenuOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                activeTab === id
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              <Icon size={18} />
              {label}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-border">
          <button
            onClick={onLogout}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors text-sm font-medium"
          >
            <LogOut size={16} />
            Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-border px-6 py-4 flex items-center justify-between z-30">
          <h2 className="text-2xl font-bold text-foreground capitalize">
            {activeTab.replace(/([A-Z])/g, " $1").trim()}
          </h2>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 hover:bg-muted rounded-lg"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* ── DASHBOARD ── */}
          {activeTab === "dashboard" && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <StatCard
                  label="Total Appointments"
                  value={dashboardStats.totalAppointments || 0}
                  icon={Calendar}
                  color="bg-blue-100 text-blue-600"
                />
                <StatCard
                  label="Pending Bookings"
                  value={dashboardStats.pendingAppointments || 0}
                  icon={Clock}
                  color="bg-amber-100 text-amber-600"
                />
                <StatCard
                  label="Confirmed Sessions"
                  value={dashboardStats.confirmedAppointments || 0}
                  icon={CheckCircle2}
                  color="bg-emerald-100 text-emerald-600"
                />
                <StatCard
                  label="Contact Leads"
                  value={dashboardStats.totalContacts || 0}
                  icon={Users}
                  color="bg-purple-100 text-purple-600"
                />
                <StatCard
                  label="Newsletter Subscribers"
                  value={dashboardStats.totalSubscribers || 0}
                  icon={Mail}
                  color="bg-pink-100 text-pink-600"
                />
                <StatCard
                  label="Published Blogs"
                  value={dashboardStats.totalBlogs || 0}
                  icon={MessageSquare}
                  color="bg-indigo-100 text-indigo-600"
                />
              </div>

              <div className="bg-white rounded-lg p-6 border border-border">
                <h3 className="text-lg font-semibold text-foreground mb-4">
                  Quick Actions
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                  {[
                    { label: "View All Appointments", tab: "appointments" },
                    { label: "Manage Contacts", tab: "contacts" },
                    { label: "Newsletter Stats", tab: "newsletter" },
                  ].map((action) => (
                    <button
                      key={action.label}
                      onClick={() => setActiveTab(action.tab as any)}
                      className="px-4 py-3 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity font-medium text-sm"
                    >
                      {action.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ── APPOINTMENTS ── */}
          {activeTab === "appointments" && (
            <div className="space-y-6">
              {/* Filters */}
              <div className="bg-white rounded-lg p-4 border border-border flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <input
                    type="text"
                    placeholder="Search by name, email, or phone..."
                    value={appointmentsSearch}
                    onChange={(e) => setAppointmentsSearch(e.target.value)}
                    className="w-full px-4 py-2 rounded-lg border border-border bg-white focus:border-primary focus:outline-none"
                  />
                </div>
                <select
                  value={appointmentsFilter}
                  onChange={(e) => setAppointmentsFilter(e.target.value as any)}
                  className="px-4 py-2 rounded-lg border border-border bg-white focus:border-primary focus:outline-none"
                >
                  {[
                    "All",
                    "Pending",
                    "Confirmed",
                    "Completed",
                    "Cancelled",
                  ].map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              {/* Appointments List */}
              {appointmentsLoading ? (
                <div className="text-center py-12 text-muted-foreground">
                  Loading appointments...
                </div>
              ) : filteredAppointments.length === 0 ? (
                <div className="text-center py-12">
                  <Calendar
                    size={48}
                    className="mx-auto mb-4 text-muted-foreground opacity-30"
                  />
                  <p className="text-muted-foreground">
                    No appointments found.
                  </p>
                </div>
              ) : (
                <div className="grid gap-4">
                  {filteredAppointments.map((apt) => (
                    <div
                      key={apt._id}
                      className="bg-white rounded-lg p-5 border border-border hover:shadow-md transition-shadow"
                    >
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-start gap-3">
                            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                              {apt.name.charAt(0).toUpperCase()}
                            </div>
                            <div className="flex-1">
                              <h3 className="font-semibold text-foreground">
                                {apt.name}
                              </h3>
                              <div className="flex flex-wrap gap-4 mt-2 text-sm text-muted-foreground">
                                <span className="flex items-center gap-1">
                                  <Mail size={14} />
                                  {apt.email}
                                </span>
                                <span className="flex items-center gap-1">
                                  <Phone size={14} />
                                  {apt.phone}
                                </span>
                              </div>
                              <div className="flex flex-wrap gap-2 mt-2">
                                <span className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded">
                                  {new Date(apt.date).toLocaleDateString()} @{" "}
                                  {apt.timeSlot}
                                </span>
                                <span
                                  className={`text-xs px-2 py-1 rounded font-medium ${
                                    apt.status === "Pending"
                                      ? "bg-amber-50 text-amber-700"
                                      : apt.status === "Confirmed"
                                        ? "bg-emerald-50 text-emerald-700"
                                        : "bg-red-50 text-red-700"
                                  }`}
                                >
                                  {apt.status}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => {
                              setSelectedAppointment(apt);
                              setAppointmentEditStatus(apt.status);
                              setAppointmentEditNotes(apt.adminNotes || "");
                            }}
                            className="flex items-center gap-1 px-3 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 text-sm"
                          >
                            <Edit2 size={14} />
                            Edit
                          </button>
                          <button
                            onClick={() => deleteAppointment(apt._id)}
                            className="flex items-center gap-1 px-3 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 text-sm"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Edit Modal */}
              {selectedAppointment && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
                  <div className="bg-white rounded-lg max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto">
                    <h3 className="text-xl font-bold text-foreground mb-6">
                      Edit Appointment: {selectedAppointment.name}
                    </h3>

                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm font-medium text-foreground">
                            Status
                          </label>
                          <select
                            value={appointmentEditStatus}
                            onChange={(e) =>
                              setAppointmentEditStatus(e.target.value)
                            }
                            className="w-full mt-1 px-3 py-2 border border-border rounded-lg focus:border-primary focus:outline-none"
                          >
                            {[
                              "Pending",
                              "Confirmed",
                              "Completed",
                              "Cancelled",
                              "No-Show",
                            ].map((s) => (
                              <option key={s} value={s}>
                                {s}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className="text-sm font-medium text-foreground">
                            Assigned To
                          </label>
                          <input
                            type="text"
                            placeholder="Instructor name"
                            className="w-full mt-1 px-3 py-2 border border-border rounded-lg focus:border-primary focus:outline-none"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="text-sm font-medium text-foreground">
                          Admin Notes
                        </label>
                        <textarea
                          value={appointmentEditNotes}
                          onChange={(e) =>
                            setAppointmentEditNotes(e.target.value)
                          }
                          rows={4}
                          placeholder="Add any internal notes..."
                          className="w-full mt-1 px-3 py-2 border border-border rounded-lg focus:border-primary focus:outline-none resize-none"
                        />
                      </div>

                      <div className="grid grid-cols-1 gap-2 text-sm text-muted-foreground bg-muted p-3 rounded">
                        <p>
                          <strong>Email:</strong> {selectedAppointment.email}
                        </p>
                        <p>
                          <strong>Phone:</strong> {selectedAppointment.phone}
                        </p>
                        <p>
                          <strong>Session:</strong>{" "}
                          {selectedAppointment.sessionType}
                        </p>
                        <p>
                          <strong>Health Condition:</strong>{" "}
                          {selectedAppointment.healthCondition || "N/A"}
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-3 mt-6">
                      <button
                        onClick={() => setSelectedAppointment(null)}
                        className="flex-1 px-4 py-2 border border-border rounded-lg hover:bg-muted transition-colors"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={() => {
                          updateAppointmentStatus(
                            selectedAppointment._id,
                            appointmentEditStatus,
                            appointmentEditNotes,
                          );
                        }}
                        className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90"
                      >
                        <Save size={16} />
                        Save Changes
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ── CONTACTS ── */}
          {activeTab === "contacts" && (
            <div className="space-y-6">
              {/* Search */}
              <div className="bg-white rounded-lg p-4 border border-border">
                <input
                  type="text"
                  placeholder="Search contacts by name, email, or message..."
                  value={contactsSearch}
                  onChange={(e) => setContactsSearch(e.target.value)}
                  className="w-full px-4 py-2 rounded-lg border border-border bg-white focus:border-primary focus:outline-none"
                />
              </div>

              {/* Contacts List */}
              {contactsLoading ? (
                <div className="text-center py-12 text-muted-foreground">
                  Loading contacts...
                </div>
              ) : filteredContacts.length === 0 ? (
                <div className="text-center py-12">
                  <Users
                    size={48}
                    className="mx-auto mb-4 text-muted-foreground opacity-30"
                  />
                  <p className="text-muted-foreground">No contacts found.</p>
                </div>
              ) : (
                <div className="grid gap-4">
                  {filteredContacts.map((contact) => (
                    <div
                      key={contact._id}
                      className="bg-white rounded-lg p-5 border border-border hover:shadow-md transition-shadow"
                    >
                      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-start gap-3">
                            <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 font-bold">
                              {contact.name.charAt(0).toUpperCase()}
                            </div>
                            <div className="flex-1">
                              <h3 className="font-semibold text-foreground">
                                {contact.name}
                              </h3>
                              <p className="text-sm text-muted-foreground">
                                {contact.subject ||
                                  contact.message.substring(0, 60)}
                              </p>
                              <div className="flex flex-wrap gap-4 mt-2 text-sm text-muted-foreground">
                                <span className="flex items-center gap-1">
                                  <Mail size={14} />
                                  {contact.email}
                                </span>
                                {contact.phone && (
                                  <span className="flex items-center gap-1">
                                    <Phone size={14} />
                                    {contact.phone}
                                  </span>
                                )}
                              </div>
                              <p className="text-xs text-muted-foreground mt-2">
                                {new Date(contact.createdAt).toLocaleString()}
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => setSelectedContact(contact)}
                            className="flex items-center gap-1 px-3 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 text-sm"
                          >
                            <Eye size={14} />
                            View
                          </button>
                          <button
                            onClick={() => deleteContact(contact._id)}
                            className="flex items-center gap-1 px-3 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 text-sm"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* View Modal */}
              {selectedContact && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
                  <div className="bg-white rounded-lg max-w-xl w-full p-6">
                    <h3 className="text-xl font-bold text-foreground mb-6">
                      Contact Details
                    </h3>

                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium text-muted-foreground">
                          Name
                        </label>
                        <p className="text-foreground font-medium">
                          {selectedContact.name}
                        </p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-muted-foreground">
                          Email
                        </label>
                        <p className="text-foreground">
                          {selectedContact.email}
                        </p>
                      </div>
                      {selectedContact.phone && (
                        <div>
                          <label className="text-sm font-medium text-muted-foreground">
                            Phone
                          </label>
                          <p className="text-foreground">
                            {selectedContact.phone}
                          </p>
                        </div>
                      )}
                      <div>
                        <label className="text-sm font-medium text-muted-foreground">
                          Message
                        </label>
                        <p className="text-foreground whitespace-pre-wrap">
                          {selectedContact.message}
                        </p>
                      </div>
                      <div className="text-xs text-muted-foreground bg-muted p-3 rounded">
                        Received:{" "}
                        {new Date(selectedContact.createdAt).toLocaleString()}
                      </div>
                    </div>

                    <div className="flex gap-3 mt-6">
                      <button
                        onClick={() => setSelectedContact(null)}
                        className="flex-1 px-4 py-2 border border-border rounded-lg hover:bg-muted transition-colors"
                      >
                        Close
                      </button>
                      <button
                        onClick={() => {
                          deleteContact(selectedContact._id);
                        }}
                        className="flex-1 px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ── NEWSLETTER ── */}
          {activeTab === "newsletter" && (
            <div className="text-center py-12">
              <Mail
                size={48}
                className="mx-auto mb-4 text-muted-foreground opacity-30"
              />
              <p className="text-muted-foreground mb-4">
                Newsletter management coming soon
              </p>
              <button
                onClick={() => setActiveTab("dashboard")}
                className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90"
              >
                Back to Dashboard
              </button>
            </div>
          )}

          {/* ── EVENTS ── */}
          {activeTab === "events" && (
            <div className="text-center py-12">
              <CalendarDays
                size={48}
                className="mx-auto mb-4 text-muted-foreground opacity-30"
              />
              <p className="text-muted-foreground mb-4">
                Events management coming soon
              </p>
              <button
                onClick={() => setActiveTab("dashboard")}
                className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90"
              >
                Back to Dashboard
              </button>
            </div>
          )}

          {/* ── BLOGS ── */}
          {activeTab === "blogs" && (
            <div>
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold text-foreground">
                  Blog Manager
                </h2>
                <div className="flex gap-2">
                  <button
                    onClick={() => setAdminBlogTab("list")}
                    className={`px-4 py-2 text-sm rounded-full font-medium transition-all ${adminBlogTab === "list" ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground hover:bg-muted"}`}
                  >
                    All Posts ({blogs.length})
                  </button>
                  <button
                    onClick={() => setAdminBlogTab("new")}
                    className={`px-4 py-2 text-sm rounded-full font-medium transition-all flex items-center gap-1.5 ${adminBlogTab === "new" ? "bg-accent text-accent-foreground" : "bg-secondary text-secondary-foreground hover:bg-muted"}`}
                  >
                    <PenLine size={13} /> New Post
                  </button>
                </div>
              </div>

              {/* List Tab */}
              {adminBlogTab === "list" && (
                <div className="space-y-4">
                  {blogs.map((b) => (
                    <div
                      key={b.id}
                      className="bg-card border border-border rounded-xl p-5 flex gap-4 items-start hover:border-primary/30 transition-colors"
                    >
                      <div className="w-20 h-16 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                        <img
                          src={b.imageUrl}
                          alt={b.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <h3 className="font-semibold text-sm mb-1 line-clamp-1">
                              {b.title}
                            </h3>
                            <p className="text-xs text-muted-foreground line-clamp-1 mb-2">
                              {b.excerpt}
                            </p>
                            <div className="flex items-center gap-3 text-xs text-muted-foreground">
                              <span className="flex items-center gap-1">
                                <Tag size={11} />
                                {b.category}
                              </span>
                              <span className="flex items-center gap-1">
                                <Calendar size={11} />
                                {b.date}
                              </span>
                              <span className="flex items-center gap-1">
                                <PenLine size={11} />
                                {b.author}
                              </span>
                            </div>
                          </div>
                          <div className="flex gap-2 flex-shrink-0">
                            <button
                              onClick={() => onBlogDelete?.(b.id)}
                              className="p-2 rounded-lg bg-red-50 text-red-500 hover:bg-red-100 transition-colors"
                              title="Delete"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                  {blogs.length === 0 && (
                    <div className="text-center py-16 text-muted-foreground">
                      <BookOpen size={40} className="mx-auto mb-3 opacity-30" />
                      <p>No blog posts yet. Create your first one!</p>
                    </div>
                  )}
                </div>
              )}

              {/* New Post Tab */}
              {adminBlogTab === "new" && (
                <div className="bg-card border border-border rounded-2xl p-8 space-y-6 max-w-3xl">
                  <h2 className="text-xl font-semibold">
                    Create New Blog Post
                  </h2>

                  {/* Cover Image */}
                  <div>
                    <label className="text-sm font-medium text-muted-foreground block mb-2">
                      Cover Image
                    </label>
                    <div
                      className="relative border-2 border-dashed border-border rounded-xl overflow-hidden cursor-pointer hover:border-primary/50 transition-colors"
                      style={{ height: blogImagePreview ? 200 : 120 }}
                      onClick={() => blogFileRef.current?.click()}
                    >
                      {blogImagePreview ? (
                        <img
                          src={blogImagePreview}
                          alt="Preview"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="flex flex-col items-center justify-center h-full gap-2 text-muted-foreground">
                          <ImageIcon size={28} className="opacity-40" />
                          <span className="text-sm">Click to upload image</span>
                        </div>
                      )}
                    </div>
                    <input
                      ref={blogFileRef}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const url = URL.createObjectURL(file);
                          setBlogImagePreview(url);
                          setBlogForm((f) => ({ ...f, imageUrl: url }));
                        }
                      }}
                    />
                    <p className="text-xs text-muted-foreground mt-1.5">
                      Or paste an image URL:
                    </p>
                    <input
                      className="mt-1 w-full px-3 py-2 bg-muted rounded-lg text-sm border border-border focus:outline-none focus:border-primary"
                      placeholder="/pdf-images/img_p10_1.png"
                      value={blogForm.imageUrl}
                      onChange={(e) => {
                        setBlogForm((f) => ({
                          ...f,
                          imageUrl: e.target.value,
                        }));
                        setBlogImagePreview(e.target.value);
                      }}
                    />
                  </div>

                  {/* Title */}
                  <div>
                    <label className="text-sm font-medium text-muted-foreground block mb-2">
                      Title *
                    </label>
                    <input
                      className="w-full px-4 py-3 bg-muted rounded-xl text-sm border border-border focus:outline-none focus:border-primary font-medium"
                      placeholder="Enter blog title..."
                      value={blogForm.title}
                      onChange={(e) =>
                        setBlogForm((f) => ({ ...f, title: e.target.value }))
                      }
                    />
                  </div>

                  {/* Excerpt */}
                  <div>
                    <label className="text-sm font-medium text-muted-foreground block mb-2">
                      Short Excerpt *
                    </label>
                    <textarea
                      rows={2}
                      className="w-full px-4 py-3 bg-muted rounded-xl text-sm border border-border focus:outline-none focus:border-primary resize-none"
                      placeholder="A one-line summary shown on the blog card..."
                      value={blogForm.excerpt}
                      onChange={(e) =>
                        setBlogForm((f) => ({ ...f, excerpt: e.target.value }))
                      }
                    />
                  </div>

                  {/* Content */}
                  <div>
                    <label className="text-sm font-medium text-muted-foreground block mb-2">
                      Full Content *
                    </label>
                    <textarea
                      rows={8}
                      className="w-full px-4 py-3 bg-muted rounded-xl text-sm border border-border focus:outline-none focus:border-primary resize-none leading-relaxed"
                      placeholder="Write your full blog content here..."
                      value={blogForm.content}
                      onChange={(e) =>
                        setBlogForm((f) => ({ ...f, content: e.target.value }))
                      }
                    />
                  </div>

                  {/* Meta fields */}
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    <div>
                      <label className="text-xs font-medium text-muted-foreground block mb-1.5">
                        Author
                      </label>
                      <select
                        className="w-full px-3 py-2 bg-muted rounded-lg text-sm border border-border focus:outline-none focus:border-primary"
                        value={blogForm.author}
                        onChange={(e) =>
                          setBlogForm((f) => ({ ...f, author: e.target.value }))
                        }
                      >
                        <option>Priya Nair</option>
                        <option>Arjun Sharma</option>
                        <option>Meera Iyer</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-xs font-medium text-muted-foreground block mb-1.5">
                        Category
                      </label>
                      <select
                        className="w-full px-3 py-2 bg-muted rounded-lg text-sm border border-border focus:outline-none focus:border-primary"
                        value={blogForm.category}
                        onChange={(e) =>
                          setBlogForm((f) => ({
                            ...f,
                            category: e.target.value,
                          }))
                        }
                      >
                        {[
                          "Wellness",
                          "Poses",
                          "Nutrition",
                          "Mindfulness",
                          "Stories",
                        ].map((c) => (
                          <option key={c}>{c}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="text-xs font-medium text-muted-foreground block mb-1.5">
                        Read Time
                      </label>
                      <select
                        className="w-full px-3 py-2 bg-muted rounded-lg text-sm border border-border focus:outline-none focus:border-primary"
                        value={blogForm.readTime}
                        onChange={(e) =>
                          setBlogForm((f) => ({
                            ...f,
                            readTime: e.target.value,
                          }))
                        }
                      >
                        {[
                          "3 min read",
                          "5 min read",
                          "7 min read",
                          "10 min read",
                          "15 min read",
                        ].map((r) => (
                          <option key={r}>{r}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {blogPublishError && (
                    <div className="text-sm text-red-500 mb-2">
                      {blogPublishError}
                    </div>
                  )}
                  {blogPublishMessage && (
                    <div className="text-sm text-emerald-600 mb-2">
                      {blogPublishMessage}
                    </div>
                  )}

                  <div className="flex gap-3 pt-2">
                    <button
                      onClick={() => onBlogPublish?.(blogForm as Blog)}
                      disabled={
                        !blogForm.title ||
                        !blogForm.excerpt ||
                        !blogForm.content ||
                        blogPublishLoading
                      }
                      className="flex items-center gap-2 px-6 py-3 bg-accent text-accent-foreground rounded-full text-sm font-medium hover:opacity-90 transition-opacity disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      <Upload size={15} />{" "}
                      {blogPublishLoading ? "Publishing..." : "Publish Post"}
                    </button>
                    <button
                      onClick={() => setAdminBlogTab("list")}
                      className="px-6 py-3 bg-secondary text-secondary-foreground rounded-full text-sm font-medium hover:bg-muted transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ── SETTINGS ── */}
          {activeTab === "settings" && (
            <div className="text-center py-12">
              <Settings
                size={48}
                className="mx-auto mb-4 text-muted-foreground opacity-30"
              />
              <p className="text-muted-foreground mb-4">Settings coming soon</p>
              <button
                onClick={() => setActiveTab("dashboard")}
                className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90"
              >
                Back to Dashboard
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Overlay for mobile menu */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/30 md:hidden z-30"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}
    </div>
  );
}
