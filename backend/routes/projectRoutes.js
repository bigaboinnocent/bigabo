import { Router } from "express";
import {
  getProjects,
  getProject,
  createProject,
  updateProject,
  deleteProject,
} from "../controllers/projectController.js";
import { requireAuth } from "../middleware/auth.js";
import { asyncHandler } from "../middleware/asyncHandler.js";

const router = Router();

router.get("/", asyncHandler(getProjects));
router.get("/:id", asyncHandler(getProject));
router.post("/", requireAuth, asyncHandler(createProject));
router.put("/:id", requireAuth, asyncHandler(updateProject));
router.delete("/:id", requireAuth, asyncHandler(deleteProject));

export default router;
