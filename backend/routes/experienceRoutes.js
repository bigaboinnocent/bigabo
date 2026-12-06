import { Router } from "express";
import {
  getExperiences,
  createExperience,
  updateExperience,
  deleteExperience,
} from "../controllers/experienceController.js";
import { requireAuth } from "../middleware/auth.js";
import { asyncHandler } from "../middleware/asyncHandler.js";

const router = Router();

router.get("/", asyncHandler(getExperiences));
router.post("/", requireAuth, asyncHandler(createExperience));
router.put("/:id", requireAuth, asyncHandler(updateExperience));
router.delete("/:id", requireAuth, asyncHandler(deleteExperience));

export default router;
