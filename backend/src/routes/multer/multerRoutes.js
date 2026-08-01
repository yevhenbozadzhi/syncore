import { Router } from "express";
import { uploadAvatarController } from "../../controllers/multer/multerController.js";
import { authMiddleware } from "../../middleware/authMiddleware.js";
import { upload } from "../../middleware/multer/multerMiddlware.js";

const router = Router();

router.put("/avatar", authMiddleware, upload, uploadAvatarController);

export default router;
