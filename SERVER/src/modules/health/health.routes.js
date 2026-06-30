import express from "express";
import * as HealthController from "./health.controller.js";

const router = express.Router();

router.post("/", HealthController.createHealthCondition);
router.get("/", HealthController.getHealthConditions);
router.get("/:id", HealthController.getHealthCondition);
router.put("/:id", HealthController.updateHealthCondition);
router.delete("/:id", HealthController.deleteHealthCondition);

export default router;
