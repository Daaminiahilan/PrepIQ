import express from "express";
import multer from "multer";
import { uploadResume } from "../controllers/workflowController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

router.post(
  "/upload",
  authMiddleware,
  upload.single("file"),
  uploadResume
);

export default route