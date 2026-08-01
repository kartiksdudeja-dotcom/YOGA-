import { useEffect, useRef, useState } from "react";
import {
  Menu,
  X,
  Clock,
  Users,
  Star,
  ChevronRight,
  Instagram,
  Facebook,
  Youtube,
  MapPin,
  Phone,
  Mail,
  ArrowRight,
  Play,
  BookOpen,
  PenLine,
  Upload,
  Trash2,
  Eye,
  Calendar,
  Tag,
  Lock,
  LogOut,
  ImageIcon,
  Search,
  CheckCircle2,
} from "lucide-react";
import AdminCRM from "./components/AdminCRM";
import { siteContent } from "../data/trikayaContent";
import logo from "../assets/original logo.png";
import logoName from "../assets/logo name.png";
import { motion, type Variants } from "framer-motion";
const NAV_LINKS = ["Home", "About", "Programs", "Library", "Blog", "Contact"];

const ABOUT_CONTENT = siteContent;

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

const fadeLeft: Variants = {
  hidden: { opacity: 0, x: -80 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

const fadeRight: Variants = {
  hidden: { opacity: 0, x: 80 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

const zoomIn: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

const staggerItem: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

// ── Data ──────────────────────────────────────────────────────────────────────

const CLASSES = [
  {
    id: 1,
    title: "School Wellness Program",
    image: "/pdf-images/img_p7_1.png",
    tag: "For Schools",
    tagColor: "bg-accent text-accent-foreground",
    level: "All Levels",
    
    desc: "Interactive yoga and mindfulness sessions for students to build focus, resilience, and healthy habits.",
  },
  {
    id: 2,
    title: "Mindful Movement",
    image: "/pdf-images/img_p8_1.png",
    tag: "Mindfulness",
    tagColor: "bg-primary text-primary-foreground",
    level: "Beginner",
    
    desc: "Gentle yoga practices that cultivate calm, body awareness, and emotional balance.",
  },
  {
    id: 3,
    title: "Breath & Balance",
    image: "/pdf-images/img_p8_2.png",
    tag: "Pranayama",
    tagColor: "bg-secondary text-secondary-foreground",
    level: "Intermediate",
   
    desc: "Breathing techniques and simple postures to steady the mind and improve concentration.",
  },
  {
    id: 4,
    title: "Youth Empowerment Yoga",
    image: "/pdf-images/img_p8_3.png",
    tag: "Children",
    tagColor: "bg-foreground text-card",
    level: "Kids",
   
    desc: "Age-appropriate yoga classes designed to boost confidence and teamwork.",
  },
  {
    id: 5,
    title: "Family Wellness Session",
    image: "/pdf-images/img_p7_2.png",
    tag: "Family",
    tagColor: "bg-accent text-accent-foreground",
    level: "All Levels",
   
    desc: "A nurturing session for parents and children to practice wellness together.",
  },
  {
    id: 6,
    title: "Therapeutic Healing Yoga",
    image: "/pdf-images/img_p7_3.png",
    tag: "Therapy",
    tagColor: "bg-primary text-primary-foreground",
    level: "Advanced",
    duration: "75 min",
    
    desc: "Yoga therapy focused on posture, stress relief, and holistic wellbeing.",
  },
];

const INSTRUCTORS = [
  {
    name: "Dr. Gayatri Bhamare",
    role: "Homeopathic Doctor & Yoga Expert",
    qualification: "Diploma in Yoga Teacher",
    exp: "15 years",
    specialty: "Therapeutic Yoga",
    image: "/pdf-images/img_p4_1.png",
    rating: 4.9,
  },
  {
    name: "Jidnyasa Vasave",
    role: "Pharmacist & Wellness Advocate",
    qualification: "M.A. in Yoga Teacher",
    exp: "12 years",
    specialty: "Mindful Movement",
    image: "/pdf-images/img_p4_2.png",
    rating: 4.8,
  },
  {
    name: "Neha Sonar",
    role: "Program Coordinator",
    qualification: "Diploma in Yoga Teacher",
    exp: "10 years",
    specialty: "Children & Youth Programs",
    image: "/pdf-images/img_p4_3.png",
    rating: 4.9,
  },
];

const SCHEDULE_DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

const SCHEDULE: Record<
  string,
  { time: string; level: string; class: string; instructor: string[] }[]
> = {
  Monday: [
    {
      time: "6:00 AM - 7:00 AM",
      level: "All Levels",
      class: "Sunrise Flow",
      instructor: ["Dr. Gayatri Bhamare", "Neha Sonar", "Jidnyasa Vasave"],
    },
    {
      time: "6:00 PM - 7:00 PM",
      level: "All Levels",
      class: "Evening Reset",
      instructor: ["Dr. Gayatri Bhamare", "Neha Sonar", "Jidnyasa Vasave"],
    },
  ],

  Tuesday: [
    {
      time: "6:00 AM - 7:00 AM",
      level: "Beginner",
      class: "Foundations Practice",
      instructor: ["Dr. Gayatri Bhamare", "Neha Sonar", "Jidnyasa Vasave"],
    },
    {
      time: "6:00 PM - 7:00 PM",
      level: "All Levels",
      class: "Breath & Balance",
      instructor: ["Dr. Gayatri Bhamare", "Neha Sonar", "Jidnyasa Vasave"],
    },
  ],

  Wednesday: [
    {
      time: "6:00 AM - 7:00 AM",
      level: "Intermediate",
      class: "Strength & Stability",
      instructor: ["Dr. Gayatri Bhamare", "Neha Sonar", "Jidnyasa Vasave"],
    },
    {
      time: "6:00 PM - 7:00 PM",
      level: "All Levels",
      class: "Mindful Movement",
      instructor: ["Dr. Gayatri Bhamare", "Neha Sonar", "Jidnyasa Vasave"],
    },
  ],

  Thursday: [
    {
      time: "6:00 AM - 7:00 AM",
      level: "Beginner",
      class: "Mobility Flow",
      instructor: ["Dr. Gayatri Bhamare", "Neha Sonar", "Jidnyasa Vasave"],
    },
    {
      time: "6:00 PM - 7:00 PM",
      level: "All Levels",
      class: "Stress Relief Yoga",
      instructor: ["Dr. Gayatri Bhamare", "Neha Sonar", "Jidnyasa Vasave"],
    },
  ],

  Friday: [
    {
      time: "6:00 AM - 7:00 AM",
      level: "All Levels",
      class: "Core & Calm",
      instructor: ["Dr. Gayatri Bhamare", "Neha Sonar", "Jidnyasa Vasave"],
    },
    {
      time: "6:00 PM - 7:00 PM",
      level: "Advanced",
      class: "Deep Stretch Session",
      instructor: ["Dr. Gayatri Bhamare", "Neha Sonar", "Jidnyasa Vasave"],
    },
  ],

  Saturday: [
    {
      time: "6:00 AM - 7:00 AM",
      level: "All Levels",
      class: "Family Wellness",
      instructor: ["Dr. Gayatri Bhamare", "Neha Sonar", "Jidnyasa Vasave"],
    },
    {
      time: "6:00 PM - 7:00 PM",
      level: "Beginner",
      class: "Weekend Reset",
      instructor: ["Dr. Gayatri Bhamare", "Neha Sonar", "Jidnyasa Vasave"],
    },
  ],

  Sunday: [
    {
      time: "6:00 AM - 7:00 AM",
      level: "All Levels",
      class: "Restorative Practice",
      instructor: ["Dr. Gayatri Bhamare", "Neha Sonar", "Jidnyasa Vasave"],
    },
    {
      time: "6:00 PM - 7:00 PM",
      level: "All Levels",
      class: "Community Flow",
      instructor: ["Dr. Gayatri Bhamare", "Neha Sonar", "Jidnyasa Vasave"],
    },
  ],
};
const TESTIMONIALS = [
  {
    name: "Priya",
    text: "Trikaya helped my child discover calm and focus at school. The sessions are engaging, supportive, and beautifully designed for young learners.",
    since: "Participant since 2023",
    avatar: "/pdf-images/img_p9_1.png",
  },
  {
    name: "Asha",
    text: "The breathing practice at Trikaya Yoga reduced my stress within weeks. I feel more grounded and resilient every day.",
    since: "Member since 2024",
    avatar: "/pdf-images/img_p9_2.png",
  },
  {
    name: "Rahul",
    text: "The teachers are knowledgeable and warm. Their school workshops are a game changer for student wellbeing.",
    since: "Parent since 2024",
    avatar: "/pdf-images/img_p9_3.png",
  },
];

const LEVEL_COLOR: Record<string, string> = {
  Beginner: "text-green-700 bg-green-100",
  Intermediate: "text-amber-700 bg-amber-100",
  Advanced: "text-red-700 bg-red-100",
  "All Levels": "text-blue-700 bg-blue-100",
  Kids: "text-purple-700 bg-purple-100",
};

const WHY_CHOOSE_TRIKAYA = [
  {
    title: "Personalized yoga plans",
    icon: "🧘",
    text: "Tailored routines that match your body, age, goals, and lifestyle.",
  },
  {
    title: "Beginner-friendly sessions",
    icon: "🌿",
    text: "Easy, supportive classes that help you build confidence step by step.",
  },
  {
    title: "Therapeutic yoga approach",
    icon: "❤️",
    text: "Holistic care focused on relief, recovery, and sustainable wellbeing.",
  },
  {
    title: "Breathwork & meditation",
    icon: "🫁",
    text: "Calm the nervous system and improve focus through mindful practice.",
  },
  {
    title: "Strength & flexibility",
    icon: "💪",
    text: "Improve posture, mobility, stamina, and everyday physical strength.",
  },
  {
    title: "Stress management",
    icon: "🧠",
    text: "Daily practices that bring clarity, composure, and emotional balance.",
  },
  {
    title: "Guided by qualified instructors",
    icon: "👩‍⚕️",
    text: "Learn with experienced mentors who guide every step with care.",
  },
];

const PROGRAM_HIGHLIGHTS = [
  "General Fitness Yoga",
  "Therapeutic Yoga",
  "Women's Wellness",
  "PCOS & Thyroid Support",
  "Stress Relief & Meditation",
  "Corporate Yoga",
  "School Yoga Programs",
  "Face Yoga",
  "Kids Yoga",
  "Senior Citizen Yoga",
  "Weight Management",
  "Flexibility & Mobility",
];

const BLOG_CATEGORIES = [
  "All",
  "Wellness",
  "Poses",
  "Nutrition",
  "Mindfulness",
  "Stories",
];

const apiBase = (() => {
  const env = (import.meta as any).env || {};
  return (
    env.VITE_API_URL ||
    (env.PROD
      ? "https://yoga-1-ljfd.onrender.com/api/v1"
      : "http://localhost:5000/api/v1")
  );
})();

interface Blog {
  id: string;
  _id?: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  category: string;
  imageUrl: string;
  coverImage?: string;
  readTime: string;
  status?: string;
  publishedAt?: string;
  imageAlt?: string;
}

const SEED_BLOGS: Blog[] = [
  {
    id: "1",
    title: "How Trikaya Yoga Transforms School Wellbeing",
    excerpt:
      "A look at our school-based program that improves focus, discipline, and student resilience.",
    content:
      "Trikaya Yoga brings mindful movement, breathing practice, and emotional support to classrooms. Our curriculum is designed to help students feel calm, grounded, and ready to learn. Through simple postures and restorative exercises, children build strength, confidence, and healthy habits that last beyond the school day.",
    author: "Dr. Gayatri Bhamare",
    date: "2026-06-15",
    category: "School Programs",
    imageUrl: "/pdf-images/img_p7_1.png",
    readTime: "5 min read",
  },
  {
    id: "2",
    title: "Breathwork for Better Focus: Practical Techniques for Students",
    excerpt:
      "Explore breathing methods that help reduce anxiety and sharpen attention in classrooms.",
    content:
      "Breathwork is one of the simplest tools we teach at Trikaya Yoga. When students learn to slow their breath, they also calm their nervous system, reduce stress, and improve concentration. These practices support both academic performance and emotional wellbeing.",
    author: "Jidnyasa Vasave",
    date: "2026-06-28",
    category: "Mindfulness",
    imageUrl: "/pdf-images/img_p8_1.png",
    readTime: "7 min read",
  },
  {
    id: "3",
    title: "Mindful Movement for Growing Minds",
    excerpt:
      "How mindful movement improves posture, balance, and self-awareness for children and adults.",
    content:
      "Our Trikaya program blends gentle yoga, meditation, and movement to create a safe space for self-expression and calm. This practice supports physical health while also teaching students the importance of being present and feeling connected to themselves.",
    author: "Neha Sonar",
    date: "2026-07-02",
    category: "Wellbeing",
    imageUrl: "/pdf-images/img_p8_2.png",
    readTime: "6 min read",
  },
];

// ── Main Component ─────────────────────────────────────────────────────────────

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDay, setActiveDay] = useState("Monday");
  const [activeFilter, setActiveFilter] = useState("All");
  const [activePage, setActivePage] = useState<"home" | "blogs" | "admin">(
    "home",
  );

  // Blog state
  const [blogs, setBlogs] = useState<Blog[]>(SEED_BLOGS);
  const [blogCategory, setBlogCategory] = useState("All");
  const [blogSearch, setBlogSearch] = useState("");
  const [selectedBlog, setSelectedBlog] = useState<Blog | null>(null);
  const [blogsLoading, setBlogsLoading] = useState(true);
  const [publishLoading, setPublishLoading] = useState(false);
  const [publishError, setPublishError] = useState("");
  const [publishMessage, setPublishMessage] = useState("");
  const [coverFile, setCoverFile] = useState<File | null>(null);

  // Admin state
  const [adminLoggedIn, setAdminLoggedIn] = useState(false);
  const [adminEmail, setAdminEmail] = useState("");
  const [adminPassword, setAdminPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [adminTab, setAdminTab] = useState<"list" | "new">("list");
  const [imagePreview, setImagePreview] = useState<string>("");
  const fileRef = useRef<HTMLInputElement>(null);

  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingStep, setBookingStep] = useState<1 | 2>(1);
  const [bookingData, setBookingData] = useState({
    className: CLASSES[0]?.title || "School Wellness Program",
    date: "",
    timeSlot: "",
    name: "",
    email: "",
    phone: "",
    notes: "",
  });
  const [bookingStatus, setBookingStatus] = useState({ type: "", message: "" });
  const [bookingSubmitting, setBookingSubmitting] = useState(false);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const [form, setForm] = useState({
    title: "",
    excerpt: "",
    content: "",
    author: "Priya Nair",
    category: "Wellness",
    imageUrl: "",
    readTime: "5 min read",
  });

  const filters = ["All", "Beginner", "Intermediate", "Advanced", "All Levels"];
  const filteredClasses =
    activeFilter === "All"
      ? CLASSES
      : CLASSES.filter((c) => c.level === activeFilter);
  const publishedBlogs = blogs.filter((b) => b.status === "Published");
  const filteredBlogs = publishedBlogs.filter((b) => {
    const matchCat = blogCategory === "All" || b.category === blogCategory;
    const matchSearch =
      b.title.toLowerCase().includes(blogSearch.toLowerCase()) ||
      b.excerpt.toLowerCase().includes(blogSearch.toLowerCase());
    return matchCat && matchSearch;
  });

  const timeSlots = [
    "06:00 AM",
    "07:00 AM",
    "08:00 AM",
    "09:00 AM",
    "10:00 AM",
    "11:00 AM",
    "04:00 PM",
    "05:00 PM",
    "06:00 PM",
    "07:00 PM",
    "07:30 PM",
  ];

  const isBookingStepOneValid =
    bookingData.className && bookingData.date && bookingData.timeSlot;
  const isBookingStepTwoValid =
    bookingData.name && bookingData.email && bookingData.phone;

  const openBookingModal = (className?: string) => {
    setBookingOpen(true);
    setBookingStep(1);
    setBookingConfirmed(false);
    setBookingStatus({ type: "", message: "" });
    setBookingData((prev) => ({
      ...prev,
      className: className || prev.className,
    }));
  };

  const closeBookingModal = () => {
    setBookingOpen(false);
    setBookingStep(1);
    setBookingStatus({ type: "", message: "" });
    setBookingConfirmed(false);
    setBookingData({
      className: CLASSES[0]?.title || "School Wellness Program",
      date: "",
      timeSlot: "",
      name: "",
      email: "",
      phone: "",
      notes: "",
    });
  };

  const handleBookingChange = (e: {
    target: { name: string; value: string };
  }) => {
    setBookingData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleBookingSubmit = async (e: any) => {
    e.preventDefault();
    if (bookingStep === 1) {
      setBookingStep(2);
      return;
    }

    if (!isBookingStepTwoValid) {
      setBookingStatus({
        type: "error",
        message: "Please complete your name, email, and phone number.",
      });
      return;
    }

    setBookingSubmitting(true);
    setBookingStatus({ type: "", message: "" });

    try {
      // Parse date string to proper Date object; backend expects ISO or Date
      const bookingDate = new Date(bookingData.date);
      if (isNaN(bookingDate.getTime())) {
        throw new Error("Invalid date selected.");
      }

      const response = await fetch(`${apiBase}/appointments`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: bookingData.name,
          email: bookingData.email,
          phone: bookingData.phone,
          date: bookingDate.toISOString(),
          timeSlot: bookingData.timeSlot,
          sessionType: "Group Class",
          healthCondition: bookingData.notes,
          message: bookingData.notes,
        }),
      });
      const json = await response.json();
      if (!response.ok) {
        throw new Error(json?.message || "Unable to submit your booking.");
      }

      setBookingConfirmed(true);
      setBookingStatus({
        type: "success",
        message:
          json?.message ||
          "Your booking request is received. Admin will confirm shortly.",
      });
    } catch (error: any) {
      setBookingStatus({
        type: "error",
        message:
          error?.message ||
          "Unable to submit booking right now. Please try again.",
      });
    } finally {
      setBookingSubmitting(false);
    }
  };

  const normalizeBlog = (blog: any): Blog => ({
    id: blog._id || blog.id || String(blog.title || Date.now()),
    _id: blog._id,
    title: blog.title || "Untitled",
    excerpt: blog.excerpt || "",
    content: blog.content || "",
    author: blog.author || "Trikaya Yoga",
    date: blog.publishedAt
      ? new Date(blog.publishedAt).toLocaleDateString()
      : blog.date || new Date(blog.createdAt || undefined).toLocaleDateString(),
    category: blog.category || "Wellness",
    imageUrl: blog.coverImage || blog.imageUrl || "/pdf-images/img_p10_1.png",
    coverImage: blog.coverImage,
    readTime:
      typeof blog.readingTime === "number"
        ? `${blog.readingTime} min read`
        : blog.readingTime || "5 min read",
    status: blog.status || "Published",
    publishedAt: blog.publishedAt,
    imageAlt: blog.imageAlt || blog.title || "",
  });

  const fetchBlogs = async () => {
    setBlogsLoading(true);
    try {
      const response = await fetch(`${apiBase}/blogs`);
      const json = await response.json();
      if (!response.ok) {
        throw new Error(
          json?.message || json?.data?.message || "Unable to load blogs.",
        );
      }
      const remoteBlogs = json?.data || [];
      setBlogs(remoteBlogs.map(normalizeBlog));
    } catch (err: any) {
      console.error("Failed to fetch blogs:", err);
    } finally {
      setBlogsLoading(false);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("adminToken");
    if (token) {
      setAdminLoggedIn(true);
    }

    const path = window.location.pathname.toLowerCase();
    if (path.startsWith("/admin")) {
      setActivePage("admin");
    } else if (path.startsWith("/blogs")) {
      setActivePage("blogs");
    } else {
      setActivePage("home");
    }

    const sectionIds = ["home", "about", "classes", "schedule", "instructors", "contact"];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    if (!sections.length) {
      fetchBlogs();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target?.id) {
          setActiveSection(visible.target.id);
        }
      },
      {
        threshold: [0.2, 0.45, 0.7],
        rootMargin: "-10% 0px -40% 0px",
      },
    );

    sections.forEach((section) => observer.observe(section));
    fetchBlogs();

    return () => observer.disconnect();
  }, []);

  const handleNav = (section: string) => {
    if (section === "blog" || section === "blogs") {
      setSelectedBlog(null);
      setBlogCategory("All");
      setBlogSearch("");
      setActivePage("blogs");
      setMenuOpen(false);
      return;
    }

    const sectionMap: Record<string, string> = {
      home: "home",
      about: "about",
      programs: "classes",
      library: "schedule",
      contact: "contact",
    };

    setActivePage("home");
    setMenuOpen(false);

    setTimeout(() => {
      const targetId = sectionMap[section] || section;
      document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth" });
    }, 50);
  };

  const handleAdminLogin = async () => {
    setLoginError("");
    setLoginLoading(true);
    try {
      const response = await fetch(`${apiBase}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email: adminEmail, password: adminPassword }),
      });

      const json = await response.json();
      if (!response.ok) {
        throw new Error(
          json?.message || json?.data?.message || "Login failed.",
        );
      }

      const token = json?.data?.accessToken;
      if (!token) {
        throw new Error("Login failed. No token received.");
      }

      localStorage.setItem("adminToken", token);
      setAdminLoggedIn(true);
      setLoginError("");
      setAdminTab("list");
    } catch (err: any) {
      setLoginError(
        err?.response?.data?.message ||
          err?.message ||
          "Login failed. Try again.",
      );
    } finally {
      setLoginLoading(false);
    }
  };

  const handleImageFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setCoverFile(file);
    setImagePreview(url);
    setForm((f) => ({ ...f, imageUrl: url }));
  };

  const handlePublish = async () => {
    if (!form.title || !form.excerpt || !form.content) return;
    const token = localStorage.getItem("adminToken");
    if (!token) {
      setPublishError("You must be logged in as admin to publish a blog.");
      return;
    }

    setPublishLoading(true);
    setPublishError("");
    setPublishMessage("");

    try {
      const payload = new FormData();
      payload.append("title", form.title);
      payload.append("excerpt", form.excerpt);
      payload.append("content", form.content);
      payload.append("category", form.category);
      payload.append("author", form.author);
      payload.append("status", "Published");
      if (coverFile) {
        payload.append("coverImage", coverFile);
      }
      payload.append("imageAlt", form.title);

      const response = await fetch(`${apiBase}/blogs`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: payload,
      });

      const json = await response.json();
      if (!response.ok) {
        throw new Error(
          json?.message || json?.data?.message || "Unable to create blog.",
        );
      }

      const createdBlog = normalizeBlog(json?.data);
      setBlogs((prev) => [createdBlog, ...prev]);
      setPublishMessage("Blog created successfully.");
      setForm({
        title: "",
        excerpt: "",
        content: "",
        author: "Priya Nair",
        category: "Wellness",
        imageUrl: "",
        readTime: "5 min read",
      });
      setCoverFile(null);
      setImagePreview("");
      setAdminTab("list");
      fetchBlogs();
    } catch (err: any) {
      if (err?.response?.status === 401 || err?.response?.status === 403) {
        localStorage.removeItem("adminToken");
        setAdminLoggedIn(false);
        setActivePage("home");
        setLoginError("Session expired. Please sign in again.");
        return;
      }
      setPublishError(
        err?.response?.data?.message ||
          err?.message ||
          "Unable to create blog. Please try again.",
      );
    } finally {
      setPublishLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    const token = localStorage.getItem("adminToken");
    if (!token) {
      setLoginError("You must be logged in as admin to delete a blog.");
      return;
    }

    try {
      const response = await fetch(`${apiBase}/blogs/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!response.ok) {
        const json = await response.json();
        throw new Error(
          json?.message || json?.data?.message || "Unable to delete blog.",
        );
      }
      setBlogs((prev) => prev.filter((b) => b.id !== id));
    } catch (err: any) {
      if (err?.response?.status === 401 || err?.response?.status === 403) {
        localStorage.removeItem("adminToken");
        setAdminLoggedIn(false);
        setActivePage("home");
        setLoginError("Session expired. Please sign in again.");
      }
    }
  };

  // ── Render: Blog Detail Modal ──
  if (selectedBlog) {
    return (
      <div
        className="min-h-screen bg-background text-foreground"
        style={{ fontFamily: "'Raleway', sans-serif" }}
      >
        <div className="max-w-3xl mx-auto px-6 py-12">
          <button
            onClick={() => setSelectedBlog(null)}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8 transition-colors"
          >
            <ChevronRight size={14} className="rotate-180" /> Back to Blogs
          </button>
          <div className="rounded-2xl overflow-hidden mb-8 h-72 bg-muted">
            <img
              src={selectedBlog.imageUrl}
              alt={selectedBlog.title}
              className="w-full h-full object-cover"
            />
          </div>
          <span className="inline-block px-3 py-1 bg-accent/15 text-accent text-xs font-medium rounded-full mb-4">
            {selectedBlog.category}
          </span>
          <h1
            className="text-3xl lg:text-4xl font-semibold mb-4 leading-tight"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {selectedBlog.title}
          </h1>
          <div className="flex items-center gap-4 text-sm text-muted-foreground mb-8 pb-6 border-b border-border">
            <span className="flex items-center gap-1.5">
              <PenLine size={13} /> {selectedBlog.author}
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar size={13} /> {selectedBlog.date}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock size={13} /> {selectedBlog.readTime}
            </span>
          </div>
          <p className="text-muted-foreground text-base leading-relaxed mb-4 font-medium italic">
            {selectedBlog.excerpt}
          </p>
          <p className="text-foreground leading-loose text-base">
            {selectedBlog.content}
          </p>
        </div>
      </div>
    );
  }

  // ── Render: Admin Panel ──
  if (activePage === "admin") {
    if (!adminLoggedIn) {
      return (
        <div
          className="min-h-screen bg-background flex items-center justify-center px-6"
          style={{ fontFamily: "'Raleway', sans-serif" }}
        >
          <div className="w-full max-w-sm bg-card border border-border rounded-2xl p-8 shadow-xl">
            <div className="flex items-center gap-2 mb-6 justify-center">
              <Lock size={20} className="text-accent" />
              <h2
                className="text-xl font-semibold"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Admin Login
              </h2>
            </div>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-muted-foreground block mb-1">
                  Email
                </label>
                <input
                  type="email"
                  className="w-full px-4 py-2.5 bg-muted rounded-lg text-sm border border-border focus:outline-none focus:border-primary"
                  placeholder="admin@trikayayoga.com"
                  value={adminEmail}
                  onChange={(e) => setAdminEmail(e.target.value)}
                />
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground block mb-1">
                  Password
                </label>
                <input
                  type="password"
                  className="w-full px-4 py-2.5 bg-muted rounded-lg text-sm border border-border focus:outline-none focus:border-primary"
                  placeholder="••••••••"
                  value={adminPassword}
                  onChange={(e) => setAdminPassword(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleAdminLogin()}
                />
              </div>
              {loginError && (
                <p className="text-red-500 text-xs">{loginError}</p>
              )}
              <button
                onClick={handleAdminLogin}
                disabled={loginLoading}
                className="w-full py-3 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loginLoading ? "Signing In..." : "Sign In"}
              </button>
            </div>
            <button
              onClick={() => setActivePage("home")}
              className="mt-4 w-full text-center text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              ← Back to site
            </button>
          </div>
        </div>
      );
    }

    return (
      <AdminCRM
        adminToken={localStorage.getItem("adminToken") || ""}
        onLogout={() => {
          setAdminLoggedIn(false);
          setActivePage("home");
          localStorage.removeItem("adminToken");
        }}
        blogs={blogs.map((b) => ({
          id: b.id,
          title: b.title,
          excerpt: b.excerpt,
          content: b.content,
          imageUrl: b.imageUrl,
          category: b.category,
          author: b.author,
          date: b.date,
          readTime: b.readTime,
          status: b.status || "Published",
        }))}
        onBlogDelete={handleDelete}
        onBlogPublish={async (blog) => {
          // Convert the form data to a Blog object and call handlePublish
          const token = localStorage.getItem("adminToken");
          if (!token) {
            setPublishError(
              "You must be logged in as admin to publish a blog.",
            );
            return;
          }

          setPublishLoading(true);
          setPublishError("");
          setPublishMessage("");

          try {
            const payload = new FormData();
            payload.append("title", blog.title);
            payload.append("excerpt", blog.excerpt);
            payload.append("content", blog.content);
            payload.append("category", blog.category);
            payload.append("author", blog.author);
            payload.append("status", "Published");
            if (
              blog.imageUrl &&
              !blog.imageUrl.startsWith("blob:") &&
              !blog.imageUrl.startsWith("http")
            ) {
              // If it's a URL path, don't send as file
            } else if (blog.imageUrl) {
              payload.append("imageAlt", blog.title);
            }

            const response = await fetch(`${apiBase}/blogs`, {
              method: "POST",
              headers: {
                Authorization: `Bearer ${token}`,
              },
              body: payload,
            });

            const json = await response.json();
            if (!response.ok) {
              throw new Error(
                json?.message ||
                  json?.data?.message ||
                  "Unable to create blog.",
              );
            }

            setPublishMessage("Blog created successfully.");
            setForm({
              title: "",
              excerpt: "",
              content: "",
              author: "Priya Nair",
              category: "Wellness",
              imageUrl: "",
              readTime: "5 min read",
            });
            setCoverFile(null);
            setImagePreview("");
          } catch (err: any) {
            setPublishError(
              err?.response?.data?.message ||
                err?.message ||
                "Unable to create blog. Please try again.",
            );
          } finally {
            setPublishLoading(false);
          }
        }}
      />
    );
  }

  // ── Render: Blogs Page ──
  if (activePage === "blogs") {
    return (
      <div
        className="min-h-screen bg-background text-foreground"
        style={{ fontFamily: "'Raleway', sans-serif" }}
      >
        {/* Nav */}
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200 shadow-sm">
          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
            <button
              onClick={() => setActivePage("home")}
              className="flex items-center gap-2"
            >
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                <span className="text-primary-foreground text-xs font-bold">
                  Y
                </span>
              </div>
              <span
                className="text-xl font-semibold tracking-wide"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Trikaya Yoga
              </span>
            </button>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setActivePage("home")}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                ← Home
              </button>
              <button
                onClick={() => setActivePage("admin")}
                className="flex items-center gap-1.5 px-4 py-2 bg-primary text-primary-foreground text-sm rounded-full hover:opacity-90 transition-opacity"
              >
                <Lock size={13} /> Admin
              </button>
            </div>
          </div>
        </nav>

        <div className="pt-24 max-w-7xl mx-auto px-6 pb-20">
          {/* Header */}
          <div className="text-center mb-12">
            <span className="text-xs tracking-widest uppercase text-accent font-medium">
              Insights & Wisdom
            </span>
            <h1
              className="text-5xl font-medium mt-2 mb-4"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              The Trikaya Journal
            </h1>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Poses, philosophy, nutrition, and stories from our community.
            </p>
          </div>

          {/* Search + Filter */}
          <div className="flex flex-col sm:flex-row gap-4 mb-10">
            <div className="relative flex-1">
              <Search
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground"
              />
              <input
                className="w-full pl-10 pr-4 py-2.5 bg-card border border-border rounded-full text-sm focus:outline-none focus:border-primary"
                placeholder="Search articles..."
                value={blogSearch}
                onChange={(e) => setBlogSearch(e.target.value)}
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {BLOG_CATEGORIES.map((c) => (
                <button
                  key={c}
                  onClick={() => setBlogCategory(c)}
                  className={`px-4 py-2 text-sm rounded-full font-medium transition-all ${blogCategory === c ? "bg-primary text-primary-foreground" : "bg-card border border-border text-foreground hover:bg-muted"}`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          {/* Featured Blog */}
          {filteredBlogs.length > 0 && (
            <div
              className="group cursor-pointer bg-card border border-border rounded-3xl overflow-hidden mb-10 grid gap-0 md:grid-cols-[1.4fr_1fr] hover:shadow-xl transition-all duration-300"
              onClick={() => setSelectedBlog(filteredBlogs[0])}
            >
              <div className="relative h-72 md:h-auto overflow-hidden bg-muted">
                <img
                  src={filteredBlogs[0].imageUrl}
                  alt={filteredBlogs[0].title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/15 to-transparent" />
              </div>
              <div className="p-10 flex flex-col justify-center gap-6">
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground bg-muted px-4 py-2 rounded-full self-start">
                  {filteredBlogs[0].category}
                </span>
                <div>
                  <h2
                    className="text-4xl lg:text-5xl font-semibold mb-4 leading-tight"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {filteredBlogs[0].title}
                  </h2>
                  <p className="text-muted-foreground text-base leading-relaxed max-w-xl">
                    {filteredBlogs[0].excerpt}
                  </p>
                </div>
                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                  <span className="inline-flex items-center gap-2">
                    <PenLine size={14} />
                    {filteredBlogs[0].author}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <Calendar size={14} />
                    {filteredBlogs[0].date}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <Clock size={14} />
                    {filteredBlogs[0].readTime}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {filteredBlogs.slice(1).map((b) => (
              <div
                key={b.id}
                className="group bg-card border border-border rounded-3xl overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col"
                onClick={() => setSelectedBlog(b)}
              >
                <div className="h-56 overflow-hidden bg-muted">
                  <img
                    src={b.imageUrl}
                    alt={b.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 flex flex-col gap-4 flex-1">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-accent bg-accent/10 rounded-full px-3 py-1">
                    {b.category}
                  </span>
                  <div className="flex-1">
                    <h3
                      className="text-2xl font-semibold mb-3 leading-snug"
                      style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                      {b.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3">
                      {b.excerpt}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-muted-foreground pt-4 border-t border-border">
                    <span className="inline-flex items-center gap-2">
                      <PenLine size={13} />
                      {b.author}
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <Clock size={13} />
                      {b.readTime}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredBlogs.length === 0 && (
            <div className="text-center py-20 text-muted-foreground">
              <BookOpen size={48} className="mx-auto mb-4 opacity-30" />
              <p className="text-lg">No articles found.</p>
            </div>
          )}
        </div>
      </div>
    );
  }

  // ── Render: Home Page ──
  return (
    <div
      className="min-h-screen overflow-x-hidden bg-background text-foreground"
      style={{ fontFamily: "'Raleway', sans-serif" }}
    >
      <style>{`
        html {
          scroll-behavior: smooth;
        }

        body {
          scroll-behavior: smooth;
        }
      `}</style>

      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 flex items-center justify-between h-[80px] md:h-[100px]">
          <div className="flex items-center gap-3 min-w-0 flex-1 md:flex-none md:min-w-[220px]">
            <img
              src={logo}
              alt="Trikaya Yoga logo"
              className="object-contain shrink-0"
              style={{ width: "52px", height: "52px" }}
            />
            <div className="leading-none min-w-0">
              <div
                className="text-[1.5rem] sm:text-[1.9rem] md:text-[2.2rem] font-semibold text-[#c78d4d]"
                style={{ fontFamily: "'Playfair Display', serif", lineHeight: 1 }}
              >
                Trikaya
              </div>
              <div
                className="text-[0.58rem] sm:text-[0.68rem] md:text-[0.72rem] tracking-[0.08em] text-[#7a5a3d] uppercase mt-1 whitespace-nowrap"
                style={{ fontFamily: "'Noto Sans Devanagari', 'Mangal', serif" }}
              >
                स्वास्थ्ये सर्वधर्माणाम्
              </div>
            </div>
          </div>

          <div className="hidden md:flex items-center justify-center gap-10 flex-1 text-[1.02rem] font-medium text-[#3d352f]">
            {NAV_LINKS.map((l) => {
              const targetId =
                l === "Home"
                  ? "home"
                  : l === "About"
                    ? "about"
                    : l === "Programs"
                      ? "classes"
                      : l === "Library"
                        ? "schedule"
                        : l === "Contact"
                          ? "contact"
                          : "home";

              const isActive = activeSection === targetId;

              return (
                <button
                  key={l}
                  onClick={() => handleNav(l.toLowerCase())}
                  className={`transition-all duration-300 ${
                    isActive ? "text-[#c77d4a]" : "text-[#3d352f] hover:text-[#1c1714]"
                  }`}
                >
                  {l}
                </button>
              );
            })}
          </div>

          <div className="hidden md:flex items-center justify-end md:min-w-[220px]">
            <button
              onClick={() => {
                setMenuOpen(false);
                openBookingModal();
              }}
              className="h-[52px] px-7 bg-[#c77d4a] text-white text-[1.02rem] font-semibold rounded-full shadow-[0_10px_20px_rgba(199,125,74,0.25)] hover:opacity-95 transition-opacity whitespace-nowrap"
            >
              Book a Session
            </button>
          </div>

          <button
            className="md:hidden text-foreground"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden border-t border-border bg-background px-6 py-4 flex flex-col gap-4">
            {NAV_LINKS.map((l) => (
              <button
                key={l}
                onClick={() => handleNav(l.toLowerCase())}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors text-left"
              >
                {l}
              </button>
            ))}
            <button
              onClick={() => {
                setMenuOpen(false);
                openBookingModal();
              }}
              className="mt-2 w-full py-2 bg-primary text-primary-foreground text-sm font-medium rounded-full"
            >
              Book a Session
            </button>
          </div>
        )}
      </nav>

      <motion.section
        id="home"
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
        className="relative overflow-hidden mt-[100px]"
        style={{
          minHeight: "calc(100vh - 100px)",
          maxHeight: "900px",
          backgroundImage: 'url("/ChatGPT Image Jul 9, 2026, 07_54_41 AM.png")',
          backgroundSize: "cover",
          backgroundPosition: "900% center",
        }}
      >
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.08),rgba(0,0,0,0.12))]" />

        <div className="relative z-10 h-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-[42%_58%] h-full items-center">
            <motion.div
  variants={staggerContainer}
  className="max-w-[560px] w-full lg:pl-12 xl:pl-20"
>
               <motion.h1
                variants={fadeLeft}
                className="mt-7 text-[2.4rem] sm:text-[3.4rem] md:text-[4.4rem] lg:text-[5rem] leading-[0.95] tracking-[-0.04em] text-white font-black break-words"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  textShadow: "0 6px 18px rgba(0,0,0,0.32)",
                  marginBottom: "0.5rem",
                  marginTop: "460px",
                  marginRight: "10px",
                }}
              >
                Trikaya Yoga
              </motion.h1>
              <motion.span
                variants={fadeLeft}
                className="inline-flex items-center gap-2 px-4 py-2 bg-[#f1efe9]/80 text-[#2d352d] border border-white/30 text-[0.75rem] font-bold rounded-full tracking-[0.14em] uppercase shadow-sm backdrop-blur-sm
                margin-top: 20px"style={{ marginTop: "20px" }}
              >
                <span className="text-base">✦</span>
                Holistic Wellness Studio
              </motion.span>

             

              <motion.p
                variants={fadeRight}
                className="mt-4 max-w-[760px] text-[0.95rem] sm:text-[1.05rem] md:text-[1.15rem] lg:text-[1.3rem] text-white/95 leading-[1.45]"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  textShadow: "0 3px 10px rgba(0,0,0,0.3)",
                }}
              >
                Trikaya Yoga empowers people to live healthier, happier, and more balanced lives.
              </motion.p>

              <motion.div
                variants={fadeUp}
                className="mt-6 flex flex-col sm:flex-row gap-4"
              >
                <motion.button
                  whileHover={{ scale: 1.05, y: -3 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleNav("classes")}
                  className="group flex items-center justify-center gap-2 px-6 sm:px-8 h-14 bg-[#c77d4a] text-white font-bold rounded-full hover:shadow-xl transition-all duration-300 whitespace-nowrap w-full sm:w-auto"
                  style={{ boxShadow: "0 20px 40px rgba(199,125,74,0.25)" }}
                >
                  Explore Classes
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05, y: -3 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setActivePage("blogs")}
                  className="flex items-center justify-center gap-2 px-6 sm:px-8 h-14 bg-white/10 text-white font-bold border border-white/30 rounded-full hover:bg-white/15 hover:border-white/50 transition-all duration-300 backdrop-blur-md whitespace-nowrap w-full sm:w-auto"
                >
                  <BookOpen size={18} /> Read Blog
                </motion.button>
              </motion.div>
            </motion.div>
          </div>
        </div>

        <div className="absolute -right-50 top-1/2 -translate-y-1/2 z-20 hidden xl:flex flex-col gap-7">
          {[
            { icon: Instagram, label: "Instagram" },
            { icon: Facebook, label: "Facebook" },
            { icon: Youtube, label: "YouTube" },
          ].map(({ icon: Icon, label }) => (
            <button
              key={label}
              aria-label={label}
              className="h-12 w-12 rounded-full border border-white/40 bg-white/15 text-white backdrop-blur-md flex items-center justify-center hover:bg-white/25 transition-all"
            >
              <Icon size={18} />
            </button>
          ))}
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center text-white/80">
          <span className="text-[0.7rem] tracking-[0.2em] uppercase">Scroll down</span>
          <div className="mt-2 text-2xl">↓</div>
        </div>
      </motion.section>

      <style>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(18px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
        }
      `}</style>

      {/* ABOUT US */}
      <motion.section
        id="about"
        className="py-24 bg-white"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.18 }}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-12 text-center">
            <span className="text-xs tracking-widest uppercase text-accent font-medium">
              About Us
            </span>
            <h2
              className="text-4xl lg:text-5xl font-medium mt-2"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              {ABOUT_CONTENT.programSummary.title}
            </h2>
          </div>

          <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-10 items-center mb-16">
            <motion.div
              variants={fadeLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="bg-card border border-border rounded-[28px] p-8 shadow-sm"
            >
              <p className="text-sm uppercase tracking-[0.2em] text-accent font-semibold mb-4">
                Our Story
              </p>
              <h3
                className="text-3xl font-semibold mb-5"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Yoga for the body, mind, and soul
              </h3>
              <p className="text-base leading-8 text-muted-foreground mb-6">
                {ABOUT_CONTENT.programSummary.description}
              </p>
              <div className="grid sm:grid-cols-3 gap-4">
                {ABOUT_CONTENT.stats.map((stat) => (
                  <motion.div
                    key={stat.label}
                    variants={staggerItem}
                    className="rounded-2xl bg-secondary p-4 border border-border"
                  >
                    <div className="text-2xl font-semibold text-foreground mb-1">
                      {stat.value}
                    </div>
                    <div className="text-xs text-muted-foreground leading-relaxed">
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              variants={zoomIn}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="relative rounded-[28px] overflow-hidden border border-border shadow-lg"
            >
              <motion.img
                whileHover={{ scale: 1.05 }}
                src="/pdf-images/img_p8_1.png"
                alt="Trikaya Yoga session"
                className="w-full h-[430px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <div className="text-xs uppercase tracking-[0.2em] text-white/80 mb-2">
                  Philosophy
                </div>
                <div className="text-2xl font-semibold">
                  Body • Mind • Soul
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.18 }}
            className="grid md:grid-cols-3 gap-6 mb-16"
          >
            {ABOUT_CONTENT.benefits.map((item) => (
              <motion.div
                key={item.title}
                variants={staggerItem}
                whileHover={{ y: -6, scale: 1.01 }}
                className="group rounded-[24px] border border-border bg-card p-6 transition-transform duration-300 hover:shadow-lg"
              >
                <div className="w-12 h-12 rounded-full bg-accent/10 text-accent flex items-center justify-center mb-4">
                  <span className="text-lg font-semibold">✓</span>
                </div>
                <h3
                  className="text-xl font-semibold mb-3"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {item.title}
                </h3>
                <p className="text-sm leading-7 text-muted-foreground">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </motion.div>

          <div className="rounded-[30px] bg-secondary p-8 md:p-10 border border-border">
            <div className="mb-8 text-center">
              <span className="text-xs tracking-widest uppercase text-accent font-medium">
                Our Reach
              </span>
              <h3
                className="text-3xl font-semibold mt-2"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                School Programs & Community Impact
              </h3>
            </div>
            <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-5">
              {ABOUT_CONTENT.schoolPrograms.map((program) => (
                <div
                  key={program.name}
                  className="rounded-2xl bg-card p-5 border border-border"
                >
                  <div className="text-xs uppercase tracking-[0.15em] text-accent font-semibold mb-3">
                    School Program
                  </div>
                  <h4 className="text-lg font-semibold mb-3 leading-snug">
                    {program.name}
                  </h4>
                  <p className="text-sm leading-7 text-muted-foreground">
                    {program.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.section>

      {/* WHY CHOOSE TRIKAYA */}
      <motion.section
        className="py-24 bg-gradient-to-br from-emerald-50 via-white to-amber-50"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.18 }}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-12 text-center">
            <span className="text-xs tracking-widest uppercase text-accent font-medium">
              Why choose us
            </span>
            <h2
              className="text-4xl lg:text-5xl font-medium mt-2"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              A wellness journey built for real life
            </h2>
          </div>

          <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-8 items-start">
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.18 }}
              className="grid sm:grid-cols-2 gap-5"
            >
              {WHY_CHOOSE_TRIKAYA.map((item) => (
                <motion.div
                  key={item.title}
                  variants={staggerItem}
                  whileHover={{ y: -6, scale: 1.01 }}
                  className="group rounded-[24px] bg-white border border-border p-5 shadow-sm hover:shadow-lg transition-all duration-300"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center text-2xl">
                      {item.icon}
                    </div>
                    <h3 className="text-lg font-semibold leading-snug">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-sm leading-7 text-muted-foreground">
                    {item.text}
                  </p>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              variants={fadeRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="rounded-[30px] bg-[#1d2d28] p-8 text-white shadow-2xl"
            >
              <div className="mb-6">
                <span className="text-xs tracking-[0.2em] uppercase text-emerald-300 font-medium">
                  Our programs
                </span>
                <h3
                  className="text-3xl mt-3"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  Designed for every goal
                </h3>
              </div>

              <div className="flex flex-wrap gap-3">
                {PROGRAM_HIGHLIGHTS.map((program) => (
                  <span
                    key={program}
                    className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-3 py-2 text-sm text-white/90 backdrop-blur-sm"
                  >
                    {program}
                  </span>
                ))}
              </div>

              <div className="mt-8 rounded-2xl bg-white/5 border border-white/10 p-5">
                <div className="flex items-center gap-3 mb-3">
                  <CheckCircle2 size={18} className="text-emerald-300" />
                  <span className="font-medium">Trusted by students, professionals, families & seniors</span>
                </div>
                <p className="text-sm leading-7 text-white/80">
                  Whether you want to feel lighter, calmer, stronger, or more focused, Trikaya brings a therapeutic and personalized path that supports your everyday wellbeing.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* CLASSES */}
      <motion.section
        id="classes"
        className="py-24 max-w-7xl mx-auto px-6"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.18 }}
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <span className="text-xs tracking-widest uppercase text-accent font-medium">
              Our Offerings
            </span>
            <h2
              className="text-4xl lg:text-5xl font-medium mt-2"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Yoga Classes
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`px-4 py-2 text-sm rounded-full font-medium transition-all ${activeFilter === f ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground hover:bg-muted"}`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredClasses.map((cls) => (
            <motion.div
              key={cls.id}
              variants={staggerItem}
              whileHover={{ y: -6, scale: 1.01 }}
              className="group bg-card rounded-2xl overflow-hidden border border-border hover:shadow-xl transition-all duration-300 flex flex-col"
            >
              <div className="relative overflow-hidden h-52 bg-muted flex-shrink-0">
                <img
                  src={cls.image}
                  alt={cls.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <span
                  className={`absolute top-3 left-3 px-3 py-1 text-xs font-semibold rounded-full ${cls.tagColor}`}
                >
                  {cls.tag}
                </span>
                <span
                  className={`absolute top-3 right-3 px-2.5 py-1 text-xs font-medium rounded-full ${LEVEL_COLOR[cls.level]}`}
                >
                  {cls.level}
                </span>
              </div>
              <div className="p-5 flex flex-col flex-1">
                <h3
                  className="text-xl font-semibold mb-2"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {cls.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">
                  {cls.desc}
                </p>
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                  <span className="flex items-center gap-1.5">
                    <Clock size={14} /> {cls.duration}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Users size={14} /> {cls.spots} spots
                  </span>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <span
                    className="text-2xl font-semibold text-accent"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {cls.price}
                  </span>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => openBookingModal(cls.title)}
                    className="flex items-center gap-1.5 px-4 py-2 bg-primary text-primary-foreground text-sm font-medium rounded-full hover:opacity-90 transition-opacity"
                  >
                    Book Now <ChevronRight size={14} />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.section>

      {/* SCHEDULE */}
      <motion.section
        id="schedule"
        className="py-24 bg-secondary"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.16 }}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-12 text-center">
            <span className="text-xs tracking-widest uppercase text-accent font-medium">
              Weekly Timetable
            </span>
            <h2
              className="text-4xl lg:text-5xl font-medium mt-2"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Class Schedule
            </h2>
          </div>
          <div className="flex flex-wrap gap-2 justify-center mb-8">
            {SCHEDULE_DAYS.map((day) => (
              <button
                key={day}
                onClick={() => setActiveDay(day)}
                className={`px-5 py-2.5 text-sm font-medium rounded-full transition-all ${activeDay === day ? "bg-primary text-primary-foreground shadow-md" : "bg-card text-foreground hover:bg-muted"}`}
              >
                {day.slice(0, 3)}
              </button>
            ))}
          </div>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-4"
          >
            {SCHEDULE[activeDay].map((item, i) => (
              <motion.div
                key={i}
                variants={staggerItem}
                whileHover={{ y: -6 }}
                className="bg-card rounded-xl p-5 border border-border hover:border-primary/40 transition-colors group"
              >
                <div className="flex items-start justify-between mb-3">
                  <span
                    className="text-lg font-semibold text-accent"
                    style={{ fontFamily: "'DM Mono', monospace" }}
                  >
                    {item.time}
                  </span>
                  <span
                    className={`px-2.5 py-0.5 text-xs font-medium rounded-full ${LEVEL_COLOR[item.level]}`}
                  >
                    {item.level}
                  </span>
                </div>
                <h4
                  className="text-xl font-semibold mb-1 group-hover:text-primary transition-colors"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {item.class}
                </h4>
                <p className="text-sm text-muted-foreground">
                  with {item.instructor}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* INSTRUCTORS */}
      <motion.section
        id="instructors"
        className="py-24 max-w-7xl mx-auto px-6"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.18 }}
      >
        <div className="mb-12 text-center">
          <span className="text-xs tracking-widest uppercase text-accent font-medium">
            Meet the Team
          </span>
          <h2
            className="text-4xl lg:text-5xl font-medium mt-2"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Our Instructors
          </h2>
        </div>
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.14 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {INSTRUCTORS.map((ins) => (
            <motion.div key={ins.name} variants={staggerItem} className="group text-center">
              <motion.div
                whileHover={{ scale: 1.04 }}
                className="relative mb-5 mx-auto w-48 h-56 rounded-2xl overflow-hidden bg-muted"
              >
                <img
                  src={ins.image}
                  alt={ins.name}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </motion.div>
              <h3
  className="text-xl font-semibold mb-1"
  style={{ fontFamily: "'Playfair Display', serif" }}
>
  {ins.name}
</h3>

<p className="text-sm text-accent font-medium">
  {ins.role}
</p>

<p className="text-sm text-gray-600 mb-2">
  {ins.qualification}
</p>

<div className="flex items-center justify-center gap-1 mb-2">
                <Star size={14} className="fill-amber-400 text-amber-400" />
                <span className="text-sm font-medium">{ins.rating}</span>
              </div>
              <p className="text-sm text-muted-foreground">{ins.specialty}</p>
              <p className="text-xs text-muted-foreground mt-1">
                {ins.exp} experience
              </p>
            </motion.div>
          ))}
        </motion.div>
      </motion.section>

      {/* BLOG PREVIEW STRIP */}
      <motion.section
        className="py-20 bg-muted"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-end justify-between mb-10">
            <div>
              <span className="text-xs tracking-widest uppercase text-accent font-medium">
                From the Blog
              </span>
              <h2
                className="text-4xl font-medium mt-2"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Latest Articles
              </h2>
            </div>
            <button
              onClick={() => setActivePage("blogs")}
              className="flex items-center gap-1.5 text-sm text-accent font-medium hover:gap-2.5 transition-all"
            >
              View all <ArrowRight size={14} />
            </button>
          </div>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {blogs.slice(0, 3).map((b) => (
              <motion.div
                key={b.id}
                variants={staggerItem}
                whileHover={{ y: -6, scale: 1.01 }}
                className="group bg-card rounded-2xl overflow-hidden border border-border hover:shadow-lg transition-all duration-300 cursor-pointer flex flex-col"
                onClick={() => {
                  setActivePage("blogs");
                  setSelectedBlog(b);
                }}
              >
                <div className="h-44 bg-muted overflow-hidden flex-shrink-0">
                  <img
                    src={b.imageUrl}
                    alt={b.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <span className="inline-block px-2.5 py-0.5 bg-accent/10 text-accent text-xs font-medium rounded-full mb-3 self-start">
                    {b.category}
                  </span>
                  <h3
                    className="font-semibold text-sm mb-2 leading-snug flex-1 line-clamp-2"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {b.title}
                  </h3>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground pt-3 border-t border-border">
                    <span>{b.author}</span>
                    <span>·</span>
                    <span>{b.readTime}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* TESTIMONIALS */}
      <motion.section
        className="py-24 bg-primary text-primary-foreground"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.18 }}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-12 text-center">
            <span className="text-xs tracking-widest uppercase text-accent font-medium">
              Stories
            </span>
            <h2
              className="text-4xl lg:text-5xl font-medium mt-2"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              What Our Members Say
            </h2>
          </div>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.12 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {TESTIMONIALS.map((t) => (
              <motion.div
                key={t.name}
                variants={staggerItem}
                whileHover={{ y: -5 }}
                className="bg-white/10 rounded-2xl p-6 border border-white/10 hover:bg-white/15 transition-colors"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={14}
                      className="fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>
                <p className="text-primary-foreground/80 leading-relaxed mb-5 text-sm italic">
                  "{t.text}"
                </p>
                <div className="flex items-center gap-3">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-10 h-10 rounded-full object-cover bg-white/20"
                  />
                  <div>
                    <div className="text-sm font-semibold">{t.name}</div>
                    <div className="text-xs text-primary-foreground/60">
                      {t.since}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* CTA */}
      <motion.section
        className="py-20 max-w-7xl mx-auto px-6"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <div className="relative rounded-3xl overflow-hidden bg-accent text-accent-foreground p-12 text-center">
          <img
            src="/pdf-images/img_p4_2.png"
            alt="Yoga class"
            className="absolute inset-0 w-full h-full object-cover opacity-20"
          />
          <div className="relative z-10">
            <h2
              className="text-4xl lg:text-5xl font-medium mb-4"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Begin Your Journey Today
            </h2>
            <p className="text-accent-foreground/80 mb-8 max-w-lg mx-auto">
              First class is complimentary. No experience needed.
            </p>
            <motion.button
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => openBookingModal()}
              className="px-8 py-3.5 bg-accent-foreground text-accent font-semibold rounded-full hover:opacity-90 transition-opacity"
            >
              Claim Free Class
            </motion.button>
          </div>
        </div>
      </motion.section>

      {/* FOOTER */}
      <footer id="contact" className="bg-foreground text-card py-16">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 rounded-full bg-accent flex items-center justify-center">
                <span className="text-accent-foreground text-xs font-bold">
                  Y
                </span>
              </div>
              <span
                className="text-lg font-semibold"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Trikaya Yoga
              </span>
            </div>
            <p className="text-card/60 text-sm leading-relaxed mb-5">
              A sanctuary for practice, community, and transformation in the
              heart of the city.
            </p>
            <div className="flex gap-3">
              {[Instagram, Facebook, Youtube].map((Icon, i) => (
                <button
                  key={i}
                  className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors"
                >
                  <Icon size={16} />
                </button>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-card/90">Classes</h4>
            <ul className="space-y-2 text-sm text-card/60">
              {[
                "Hatha Flow",
                "Vinyasa Power",
                "Yin & Restore",
                "Ashtanga",
                "Aerial Yoga",
                "Meditation",
              ].map((c) => (
                <li key={c}>
                  <a
                    href="#classes"
                    className="hover:text-accent transition-colors"
                  >
                    {c}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-card/90">Studio</h4>
            <ul className="space-y-2 text-sm text-card/60">
              {[
                "About Us",
                "Our Team",
                "Schedule",
                "Pricing",
                "Blog",
                "Careers",
              ].map((l) => (
                <li key={l}>
                  <a href="#" className="hover:text-accent transition-colors">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-card/90">Contact</h4>
            <ul className="space-y-3 text-sm text-card/60">
              <li className="flex items-start gap-2.5">
                <MapPin
                  size={15}
                  className="mt-0.5 flex-shrink-0 text-accent"
                />
                42, Lotus Lane, Koramangala, Bengaluru 560034
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={15} className="flex-shrink-0 text-accent" />
                +91 98765 43210
              </li>
              <li className="flex items-center gap-2.5">
                <Mail size={15} className="flex-shrink-0 text-accent" />
                hello@trikaya.yoga
              </li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-card/40">
          <span>© 2026 Trikaya Yoga. All rights reserved.</span>
          <div className="flex gap-6">
            <a href="#" className="hover:text-accent transition-colors">
              Privacy
            </a>
            <a href="#" className="hover:text-accent transition-colors">
              Terms
            </a>
            <button
              onClick={() => setActivePage("admin")}
              className="hover:text-accent transition-colors flex items-center gap-1"
            >
              <Lock size={10} /> Admin
            </button>
          </div>
        </div>
      </footer>

      {bookingOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4 py-6">
          <div className="w-full max-w-xl overflow-hidden rounded-[2rem] bg-[#f8f1e7] shadow-2xl ring-1 ring-black/10">
            <div className="bg-[#41643f] px-6 py-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-semibold text-white">
                    Book a Class
                  </h2>
                  <p className="mt-1 text-sm text-white/80">
                    Step {bookingStep} of 2 —{" "}
                    {bookingStep === 1
                      ? "Choose your class & time"
                      : "Your details"}
                  </p>
                </div>
                <button
                  onClick={closeBookingModal}
                  className="rounded-full border border-white/20 bg-white/10 px-3 py-2 text-white hover:bg-white/20 transition-colors"
                >
                  <X size={18} />
                </button>
              </div>
            </div>
            <div className="space-y-6 px-6 py-6">
              {!bookingConfirmed ? (
                <form onSubmit={handleBookingSubmit} className="space-y-6">
                  {bookingStep === 1 ? (
                    <div className="space-y-5">
                      <div>
                        <label className="mb-2 block text-sm font-medium text-foreground">
                          Select Class *
                        </label>
                        <select
                          name="className"
                          value={bookingData.className}
                          onChange={handleBookingChange}
                          className="w-full rounded-3xl border border-border bg-white px-4 py-3 text-sm shadow-sm focus:border-primary focus:outline-none"
                        >
                          {CLASSES.map((cls) => (
                            <option key={cls.id} value={cls.title}>
                              {cls.title}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="mb-2 block text-sm font-medium text-foreground">
                          Preferred Date *
                        </label>
                        <input
                          type="date"
                          name="date"
                          value={bookingData.date}
                          onChange={handleBookingChange}
                          className="w-full rounded-3xl border border-border bg-white px-4 py-3 text-sm shadow-sm focus:border-primary focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="mb-3 block text-sm font-medium text-foreground">
                          Time Slot *
                        </label>
                        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                          {timeSlots.map((slot) => (
                            <button
                              type="button"
                              key={slot}
                              onClick={() =>
                                setBookingData((prev) => ({
                                  ...prev,
                                  timeSlot: slot,
                                }))
                              }
                              className={`rounded-3xl border px-3 py-3 text-sm transition-colors ${
                                bookingData.timeSlot === slot
                                  ? "border-[#a88355] bg-[#f1e3d3] text-foreground"
                                  : "border-border bg-white text-muted-foreground hover:border-primary"
                              }`}
                            >
                              {slot}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-5">
                      <div className="rounded-3xl bg-white p-4 text-sm text-muted-foreground shadow-sm">
                        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                          <span className="font-semibold text-foreground">
                            {bookingData.className}
                          </span>
                          <span>{bookingData.date || "No date selected"}</span>
                          <span>
                            {bookingData.timeSlot || "No time selected"}
                          </span>
                        </div>
                      </div>

                      <div>
                        <label className="mb-2 block text-sm font-medium text-foreground">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={bookingData.name}
                          onChange={handleBookingChange}
                          placeholder="Your full name"
                          className="w-full rounded-3xl border border-border bg-white px-4 py-3 text-sm shadow-sm focus:border-primary focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="mb-2 block text-sm font-medium text-foreground">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={bookingData.email}
                          onChange={handleBookingChange}
                          placeholder="you@example.com"
                          className="w-full rounded-3xl border border-border bg-white px-4 py-3 text-sm shadow-sm focus:border-primary focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="mb-2 block text-sm font-medium text-foreground">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={bookingData.phone}
                          onChange={handleBookingChange}
                          placeholder="+91 98765 43210"
                          className="w-full rounded-3xl border border-border bg-white px-4 py-3 text-sm shadow-sm focus:border-primary focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="mb-2 block text-sm font-medium text-foreground">
                          Notes (optional)
                        </label>
                        <textarea
                          name="notes"
                          value={bookingData.notes}
                          onChange={handleBookingChange}
                          rows={4}
                          placeholder="Any injuries, preferences, or questions..."
                          className="w-full rounded-3xl border border-border bg-white px-4 py-3 text-sm shadow-sm focus:border-primary focus:outline-none resize-none"
                        />
                      </div>
                    </div>
                  )}

                  {bookingStatus.message && (
                    <div
                      className={`rounded-3xl px-4 py-3 text-sm ${
                        bookingStatus.type === "error"
                          ? "bg-red-50 text-red-600"
                          : "bg-emerald-50 text-emerald-700"
                      }`}
                    >
                      {bookingStatus.message}
                    </div>
                  )}

                  <div className="flex flex-col gap-3 sm:flex-row sm:justify-between sm:items-center">
                    {bookingStep === 2 && (
                      <button
                        type="button"
                        onClick={() => setBookingStep(1)}
                        className="rounded-3xl border border-border bg-white px-6 py-3 text-sm font-medium text-foreground hover:bg-muted transition-colors"
                      >
                        Back
                      </button>
                    )}
                    <button
                      type="submit"
                      disabled={
                        bookingSubmitting ||
                        (bookingStep === 1
                          ? !isBookingStepOneValid
                          : !isBookingStepTwoValid)
                      }
                      className="rounded-3xl bg-[#ac5f30] px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-[#8f4f28] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {bookingSubmitting
                        ? "Submitting..."
                        : bookingStep === 1
                          ? "Continue →"
                          : "Confirm Booking"}
                    </button>
                  </div>
                </form>
              ) : (
                <div className="space-y-6">
                  <div className="rounded-[1.75rem] bg-white p-6 shadow-sm">
                    <div className="mb-5 text-center">
                      <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                        <CheckCircle2 size={28} />
                      </div>
                      <h3 className="text-xl font-semibold text-foreground">
                        Booking Confirmed!
                      </h3>
                      <p className="text-sm text-muted-foreground mt-2">
                        You’re all set. A confirmation will be sent to your
                        email.
                      </p>
                    </div>
                    <div className="grid gap-3 rounded-3xl bg-[#f7ede1] p-4 text-sm text-foreground">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Class</span>
                        <strong>{bookingData.className}</strong>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Date</span>
                        <strong>{bookingData.date}</strong>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Time</span>
                        <strong>{bookingData.timeSlot}</strong>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Name</span>
                        <strong>{bookingData.name}</strong>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={closeBookingModal}
                    className="w-full rounded-3xl bg-[#41643f] px-6 py-3 text-sm font-semibold text-white hover:bg-[#335032] transition-colors"
                  >
                    Done
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
