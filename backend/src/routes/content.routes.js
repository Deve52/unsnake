import express from "express";
import { authMiddleware } from "../middleware/auth.middleware.js";
import { uploadContentController } from "../controller/content.controller.js";
import multer from "multer";
let router = express.Router();

let upload = multer({storage: multer.memoryStorage()});



router.post("/uploadImage",authMiddleware,upload.single("image"),uploadContentController)




export default router;