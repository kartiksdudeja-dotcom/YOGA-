import express from "express";
import * as YogaController from "./yoga.controller.js";
import { protect } from "../../middleware/auth.middleware.js";
import upload from "../../middleware/upload.middleware.js";

const router = express.Router();

router.post(
  "/",
  protect,
  upload.single("coverImage"),
  YogaController.createYogaPose,
);
router.get("/", YogaController.getYogaPoses);
router.get("/:id", YogaController.getYogaPose);
router.put(
  "/:id",
  protect,
  upload.single("coverImage"),
  YogaController.updateYogaPose,
);
router.delete("/:id", protect, YogaController.deleteYogaPose);

export default router;
