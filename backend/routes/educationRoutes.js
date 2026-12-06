import { Router } from "express";
import {
  getEducation,
  createEducation,
  updateEducation,
  deleteEducation,
} from "../controllers/educationController.js";
import { requireAuth } from "../middleware/auth.js";
import { asyncHandler } from "../middleware/asyncHandler.js";

const router = Router();

router.get("/", asyncHandler(getEducation));
router.post("/", requireAuth, asyncHandler(createEducation));
router.put("/:id", requireAuth, asyncHandler(updateEducation));
router.delete("/:id", requireAuth, asyncHandler(deleteEducation));

export default router;
