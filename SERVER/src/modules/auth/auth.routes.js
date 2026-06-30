import express from "express";
import * as AuthController from "./auth.controller.js";
import {
    registerValidation,
    loginValidation,
    forgotPasswordValidation,
    resetPasswordValidation,
    changePasswordValidation,
} from "./auth.validation.js";
import { protect } from "../../middleware/auth.middleware.js";

const router = express.Router();

// Public routes
router.post("/register",       registerValidation,       AuthController.register);
router.post("/login",          loginValidation,          AuthController.login);
router.post("/refresh-token",                            AuthController.refreshToken);
router.post("/forgot-password", forgotPasswordValidation, AuthController.forgotPassword);
router.post("/reset-password/:token", resetPasswordValidation, AuthController.resetPassword);

// Protected routes (JWT required)
router.use(protect);
router.post("/logout",         AuthController.logout);
router.get("/profile",         AuthController.getProfile);
router.put("/profile",         AuthController.updateProfile);
router.put("/change-password", changePasswordValidation, AuthController.changePassword);

export default router;
