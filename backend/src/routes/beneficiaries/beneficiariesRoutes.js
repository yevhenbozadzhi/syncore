import { Router } from "express";
import {
  getAllBeneficiariesController,
  createBeneficiaryController,
  deleteBeneficiaryController,
} from "../../controllers/benefeciaries/benefeciariesController.js";
import { authMiddleware } from "../../middleware/authMiddleware.js";

const router = Router();

router.get(
  "/get-all-beneficiaries",
  authMiddleware,
  getAllBeneficiariesController,
);
router.post("/create-beneficiary", authMiddleware, createBeneficiaryController);
router.delete(
  "/delete-beneficiary/:id",
  authMiddleware,
  deleteBeneficiaryController,
);

export default router;
