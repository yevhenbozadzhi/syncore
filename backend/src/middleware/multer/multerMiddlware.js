import multer from "multer";
import path from "path";
export const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    const unique = Date.now() + "-" + Math.random() * 1e9;
    cb(null, unique + "-" + path.extname(file.originalname));
  },
});

export const upload = multer({ storage: storage }).single("avatar");
