import { Router } from "express";
import * as AuthController from "./controller";

const router = Router();

router.post("/register", AuthController.register);
router.post("/login", AuthController.login);
router.post("/google", AuthController.googleLogin); // 🔹 baru

export default router;
