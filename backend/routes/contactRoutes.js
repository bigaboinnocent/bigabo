import { Router } from "express";
import {
  createContact,
  getContacts,
  markContactRead,
  deleteContact,
} from "../controllers/contactController.js";
import { requireAuth } from "../middleware/auth.js";
import { asyncHandler } from "../middleware/asyncHandler.js";

const router = Router();

router.post("/", asyncHandler(createContact));
router.get("/", requireAuth, asyncHandler(getContacts));
router.put("/:id/read", requireAuth, asyncHandler(markContactRead));
router.delete("/:id", requireAuth, asyncHandler(deleteContact));

export default router;
