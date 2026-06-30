import express from "express";
import * as TestimonialController from "./testimonial.controller.js";

const router = express.Router();

router.post("/", TestimonialController.createTestimonial);
router.get("/", TestimonialController.getTestimonials);
router.get("/:id", TestimonialController.getTestimonial);
router.put("/:id", TestimonialController.updateTestimonial);
router.delete("/:id", TestimonialController.deleteTestimonial);

export default router;
