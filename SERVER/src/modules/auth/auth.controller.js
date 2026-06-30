import Founder from "./auth.model.js";
import {
    generateAccessToken,
    generateRefreshToken,
    verifyRefreshToken,
    generateResetToken,
} from "../../utils/token.js";
import {
    sendPasswordResetEmail,
    sendWelcomeEmail,
} from "../../utils/mailer.js";
import asyncHandler from "../../utils/asyncHandler.js";
import ApiResponse from "../../utils/ApiResponse.js";
import ApiError from "../../utils/ApiError.js";
import crypto from "crypto";

// ─── Register ────────────────────────────────────────────────────────────────
export const register = asyncHandler(async (req, res) => {
    const { name, email, password, role } = req.body;

    const existing = await Founder.findOne({ email });
    if (existing) throw new ApiError(409, "Email already registered");

    const founder = await Founder.create({ name, email, password, role });

    // Send welcome email (non-blocking)
    sendWelcomeEmail(email, name).catch(() => {});

    res.status(201).json(new ApiResponse(201, "Founder registered successfully", {
        id: founder._id,
        name: founder.name,
        email: founder.email,
        role: founder.role,
    }));
});

// ─── Login ────────────────────────────────────────────────────────────────────
export const login = asyncHandler(async (req, res) => {
    const { email, password } = req.body;

    const founder = await Founder.findOne({ email }).select("+password +refreshToken");
    if (!founder) throw new ApiError(401, "Invalid email or password");

    const isMatch = await founder.comparePassword(password);
    if (!isMatch) throw new ApiError(401, "Invalid email or password");

    if (!founder.isActive) throw new ApiError(403, "Account is deactivated");

    const payload = { id: founder._id, role: founder.role };
    const accessToken = generateAccessToken(payload);
    const refreshToken = generateRefreshToken(payload);

    // Store refresh token in DB
    founder.refreshToken = refreshToken;
    founder.lastLogin = new Date();
    await founder.save({ validateBeforeSave: false });

    // Set refresh token in httpOnly cookie
    res.cookie("refreshToken", refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    res.json(new ApiResponse(200, "Login successful", {
        accessToken,
        founder: {
            id: founder._id,
            name: founder.name,
            email: founder.email,
            role: founder.role,
            photo: founder.photo,
        },
    }));
});

// ─── Refresh Token ────────────────────────────────────────────────────────────
export const refreshToken = asyncHandler(async (req, res) => {
    const token = req.cookies?.refreshToken || req.body?.refreshToken;
    if (!token) throw new ApiError(401, "Refresh token missing");

    const decoded = verifyRefreshToken(token);

    const founder = await Founder.findById(decoded.id).select("+refreshToken");
    if (!founder || founder.refreshToken !== token) {
        throw new ApiError(401, "Invalid or expired refresh token");
    }

    const payload = { id: founder._id, role: founder.role };
    const newAccessToken = generateAccessToken(payload);
    const newRefreshToken = generateRefreshToken(payload);

    // Rotate refresh token
    founder.refreshToken = newRefreshToken;
    await founder.save({ validateBeforeSave: false });

    res.cookie("refreshToken", newRefreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.json(new ApiResponse(200, "Token refreshed", { accessToken: newAccessToken }));
});

// ─── Logout ───────────────────────────────────────────────────────────────────
export const logout = asyncHandler(async (req, res) => {
    const founder = await Founder.findById(req.founder.id).select("+refreshToken");
    if (founder) {
        founder.refreshToken = null;
        await founder.save({ validateBeforeSave: false });
    }

    res.clearCookie("refreshToken");
    res.json(new ApiResponse(200, "Logged out successfully"));
});

// ─── Get Profile ──────────────────────────────────────────────────────────────
export const getProfile = asyncHandler(async (req, res) => {
    const founder = await Founder.findById(req.founder.id);
    if (!founder) throw new ApiError(404, "Founder not found");

    res.json(new ApiResponse(200, "Profile fetched", founder));
});

// ─── Update Profile ───────────────────────────────────────────────────────────
export const updateProfile = asyncHandler(async (req, res) => {
    const { name, bio, photo } = req.body;

    const founder = await Founder.findByIdAndUpdate(
        req.founder.id,
        { name, bio, photo },
        { new: true, runValidators: true }
    );

    res.json(new ApiResponse(200, "Profile updated", founder));
});

// ─── Forgot Password ──────────────────────────────────────────────────────────
export const forgotPassword = asyncHandler(async (req, res) => {
    const { email } = req.body;

    const founder = await Founder.findOne({ email });
    // Always respond the same to prevent email enumeration
    if (!founder) {
        return res.json(new ApiResponse(200, "If that email exists, a reset link has been sent"));
    }

    const { token, hashed, expires } = generateResetToken();

    founder.resetPasswordToken = hashed;
    founder.resetPasswordExpires = expires;
    await founder.save({ validateBeforeSave: false });

    const resetUrl = `${process.env.CLIENT_URL}/reset-password/${token}`;

    try {
        await sendPasswordResetEmail(email, founder.name, resetUrl);
        res.json(new ApiResponse(200, "Password reset email sent"));
    } catch (err) {
        founder.resetPasswordToken = undefined;
        founder.resetPasswordExpires = undefined;
        await founder.save({ validateBeforeSave: false });
        throw new ApiError(500, "Email could not be sent. Please try again.");
    }
});

// ─── Reset Password ───────────────────────────────────────────────────────────
export const resetPassword = asyncHandler(async (req, res) => {
    const { token } = req.params;
    const { password } = req.body;

    const hashed = crypto.createHash("sha256").update(token).digest("hex");

    const founder = await Founder.findOne({
        resetPasswordToken: hashed,
        resetPasswordExpires: { $gt: Date.now() },
    }).select("+resetPasswordToken +resetPasswordExpires");

    if (!founder) throw new ApiError(400, "Invalid or expired reset token");

    founder.password = password;
    founder.resetPasswordToken = undefined;
    founder.resetPasswordExpires = undefined;
    await founder.save();

    res.json(new ApiResponse(200, "Password reset successful. Please log in."));
});

// ─── Change Password ──────────────────────────────────────────────────────────
export const changePassword = asyncHandler(async (req, res) => {
    const { currentPassword, newPassword } = req.body;

    const founder = await Founder.findById(req.founder.id).select("+password");
    if (!founder) throw new ApiError(404, "Founder not found");

    const isMatch = await founder.comparePassword(currentPassword);
    if (!isMatch) throw new ApiError(401, "Current password is incorrect");

    founder.password = newPassword;
    await founder.save();

    res.json(new ApiResponse(200, "Password changed successfully"));
});
