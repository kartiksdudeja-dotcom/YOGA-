import multer from "multer";
import ApiError from "../utils/ApiError.js";

// Use memory storage so we get a buffer to stream to Cloudinary
const storage = multer.memoryStorage();

// Allowed MIME types
const allowedMimeTypes = [
    "image/jpeg",
    "image/png",
    "image/webp",
    "image/gif",
    "image/svg+xml",
];

const fileFilter = (req, file, cb) => {
    if (allowedMimeTypes.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(
            new ApiError(400, "Invalid file type. Only JPEG, PNG, WebP, GIF, and SVG are allowed."),
            false
        );
    }
};

// 5 MB limit
const upload = multer({
    storage,
    fileFilter,
    limits: { fileSize: 5 * 1024 * 1024 },
});

export default upload;
