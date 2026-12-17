import multer from "multer";
import { AppError } from "../utils/error.util.js";
import { StatusCodes } from "http-status-codes";
import path from "path";

const upload = multer({
    dest: "uploads/",
    limits: { fileSize: 5 * 1024 * 1024 }, // 5 mb
    storage: multer.diskStorage({
        destination: "uploads/",
        filename: (_req, file, cb) => {
            cb(null, file.originalname);
        },
    }),

    fileFilter: (_req, file, cb) => {
        let ext = path.extname(file.originalname);

        if (ext !== ".jpg" && ext !== ".jpeg" && ext !== ".png" && ext !== ".webp") {
            cb(new AppError(`Unsupported file type ${ext}`, StatusCodes.BAD_REQUEST));
            return;
        }

        cb(null, true);
    },
});

export default upload;
