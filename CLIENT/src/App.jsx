import { Routes, Route, Outlet } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Appointments from "./pages/Appointments";
import YogaLibrary from "./pages/YogaLibrary";
import Blogs from "./pages/Blogs";
import NotFound from "./pages/NotFound";

// Admin Imports
import Login from "./pages/admin/Login";
import AdminLayout from "./pages/admin/AdminLayout";
import Dashboard from "./pages/admin/Dashboard";
import AdminAppointments from "./pages/admin/AdminAppointments";
import AdminBlogs from "./pages/admin/AdminBlogs";
import AdminContacts from "./pages/admin/AdminContacts";
import AdminSubscribers from "./pages/admin/AdminSubscribers";
import AdminYoga from "./pages/admin/AdminYoga";
import PlaceholderView from "./pages/admin/PlaceholderView";
import ProtectedRoute from "./components/ProtectedRoute";

// Public Layout Wrapper
const PublicLayout = () => (
  <div className="app-container">
    <Navbar />
    <main className="main-content">
      <Outlet />
    </main>
    <Footer />
  </div>
);

function App() {
  return (
    <Routes>
      {/* Public Site Routes */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/library" element={<YogaLibrary />} />
        <Route path="/appointments" element={<Appointments />} />
        <Route path="*" element={<NotFound />} />
      </Route>

      {/* Admin CRM Routes */}
      <Route path="/admin/login" element={<Login />} />

      <Route element={<ProtectedRoute />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="appointments" element={<AdminAppointments />} />
          <Route path="blogs" element={<AdminBlogs />} />
          <Route path="yoga" element={<AdminYoga />} />
          <Route path="contacts" element={<AdminContacts />} />
          <Route path="subscribers" element={<AdminSubscribers />} />
          <Route
            path="settings"
            element={<PlaceholderView title="Settings" />}
          />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
