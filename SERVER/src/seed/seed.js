import mongoose from "mongoose";
import dotenv from "dotenv";
import Category from "../modules/categories/category.model.js";
import Founder from "../modules/auth/auth.model.js";
import Settings from "../modules/settings/settings.model.js";

dotenv.config();

const defaultCategories = [
    { name: "Mental Health",      slug: "mental-health",      color: "#818cf8", displayOrder: 1 },
    { name: "Back Pain",          slug: "back-pain",          color: "#f87171", displayOrder: 2 },
    { name: "Neck Pain",          slug: "neck-pain",          color: "#fb923c", displayOrder: 3 },
    { name: "Diabetes",           slug: "diabetes",           color: "#34d399", displayOrder: 4 },
    { name: "Weight Loss",        slug: "weight-loss",        color: "#60a5fa", displayOrder: 5 },
    { name: "Women's Health",     slug: "womens-health",      color: "#f472b6", displayOrder: 6 },
    { name: "PCOS",               slug: "pcos",               color: "#c084fc", displayOrder: 7 },
    { name: "Meditation",         slug: "meditation",         color: "#2dd4bf", displayOrder: 8 },
    { name: "Kids Yoga",          slug: "kids-yoga",          color: "#facc15", displayOrder: 9 },
    { name: "Senior Yoga",        slug: "senior-yoga",        color: "#a3e635", displayOrder: 10 },
    { name: "Stress",             slug: "stress",             color: "#fb7185", displayOrder: 11 },
    { name: "Anxiety",            slug: "anxiety",            color: "#a78bfa", displayOrder: 12 },
    { name: "Lifestyle",          slug: "lifestyle",          color: "#22d3ee", displayOrder: 13 },
    { name: "Heart Health",       slug: "heart-health",       color: "#f43f5e", displayOrder: 14 },
    { name: "Thyroid",            slug: "thyroid",            color: "#38bdf8", displayOrder: 15 },
    { name: "Arthritis",          slug: "arthritis",          color: "#4ade80", displayOrder: 16 },
    { name: "Digestive Health",   slug: "digestive-health",   color: "#fbbf24", displayOrder: 17 },
    { name: "Sleep Disorders",    slug: "sleep-disorders",    color: "#6366f1", displayOrder: 18 },
];

const defaultFounder = {
    name: "Trikaya Admin",
    email: "admin@trikayayoga.com",
    password: "Trikaya@123",
    role: "SuperAdmin",
};

const defaultSettings = {
    siteName: "Trikaya Yoga",
    siteTagline: "Heal Through Yoga",
    siteEmail: "info@trikayayoga.com",
    socialLinks: {
        facebook: "",
        instagram: "",
        youtube: "",
        twitter: "",
        linkedin: "",
        whatsapp: "",
    },
};

const seedDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("✅ MongoDB Connected for seeding");

        // Seed Categories
        await Category.deleteMany({});
        await Category.insertMany(defaultCategories);
        console.log(`🌱 Seeded ${defaultCategories.length} categories`);

        // Seed Founder (only if not exists)
        const existingFounder = await Founder.findOne({ email: defaultFounder.email });
        if (!existingFounder) {
            await Founder.create(defaultFounder);
            console.log(`👤 Created default founder: ${defaultFounder.email}`);
            console.log(`🔐 Default password: ${defaultFounder.password}`);
        } else {
            console.log("👤 Default founder already exists — skipping");
        }

        // Seed Settings (singleton)
        const existingSettings = await Settings.findOne();
        if (!existingSettings) {
            await Settings.create(defaultSettings);
            console.log("⚙️  Created default settings");
        } else {
            console.log("⚙️  Settings already exist — skipping");
        }

        console.log("\n✅ Database seeded successfully!");
        console.log("─────────────────────────────────────");
        console.log(`📧 Login Email    : ${defaultFounder.email}`);
        console.log(`🔑 Login Password : ${defaultFounder.password}`);
        console.log("─────────────────────────────────────\n");
        process.exit(0);
    } catch (error) {
        console.error("❌ Seeding failed:", error.message);
        process.exit(1);
    }
};

seedDB();
