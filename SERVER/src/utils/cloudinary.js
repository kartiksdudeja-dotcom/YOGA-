import cloudinary from "../config/cloudinary.js";

/**
 * Upload a file buffer to Cloudinary via upload_stream.
 * @param {Buffer} buffer      - File buffer from multer memoryStorage
 * @param {string} folder      - Cloudinary folder (e.g. "trikaya/blogs")
 * @param {object} options     - Extra Cloudinary upload options
 * @returns {{ url, cloudinaryId }}
 */
export const uploadToCloudinary = (buffer, folder = "trikaya", options = {}) => {
    return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
            {
                folder,
                resource_type: "image",
                transformation: [{ quality: "auto", fetch_format: "auto" }],
                ...options,
            },
            (error, result) => {
                if (result) {
                    resolve({
                        url: result.secure_url,
                        cloudinaryId: result.public_id,
                    });
                } else {
                    reject(error);
                }
            }
        );
        stream.end(buffer);
    });
};

/**
 * Delete an image from Cloudinary by its public_id.
 * @param {string} cloudinaryId
 */
export const deleteFromCloudinary = async (cloudinaryId) => {
    if (!cloudinaryId) return;
    return await cloudinary.uploader.destroy(cloudinaryId);
};

export default cloudinary;
