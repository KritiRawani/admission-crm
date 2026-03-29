import express from "express";
import {
    createApplicant,
    allocateSeat,
    confirmAdmission,
    getAllApplicants,
    updateDocs,
    updateFee
} from "../controllers/ApplicantController.js";

const router = express.Router();

router.post("/create", createApplicant);
router.post("/allocate", allocateSeat);
router.post("/confirm", confirmAdmission);
router.get("/all", getAllApplicants);
router.patch("/docs/:id", updateDocs);
router.patch("/fee/:id", updateFee);

export default router;