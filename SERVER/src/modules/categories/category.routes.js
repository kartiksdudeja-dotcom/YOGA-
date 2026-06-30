import express from "express";
import * as CategoryController from "./category.controller.js";

const router = express.Router();

router.post("/", CategoryController.createCategory);

router.get("/", CategoryController.getCategories);

router.put("/:id", CategoryController.updateCategory);

router.delete("/:id", CategoryController.deleteCategory);

export default router;
