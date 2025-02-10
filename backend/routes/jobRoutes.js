import express from "express";
import { getJbById, getJobs } from "../controllers/jobController.js";

const router = express.Router();

// Route to get all jobs data
router.get("/", getJobs);

// Route to get a single job by id
router.get("/:id", getJbById);

export default router;
