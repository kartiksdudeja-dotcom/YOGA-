import express from "express";
import * as VideoController from "./video.controller.js";

const router = express.Router();

router.post("/", VideoController.createVideo);
router.get("/", VideoController.getVideos);
router.get("/:id", VideoController.getVideo);
router.put("/:id", VideoController.updateVideo);
router.delete("/:id", VideoController.deleteVideo);

export default router;
