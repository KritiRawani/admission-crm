import express from "express";
import { createProgram, getAllPrograms } from "../controllers/ProgramController.js";

const router = express.Router();

router.post("/create", createProgram);
router.get("/all", getAllPrograms);

export default router;