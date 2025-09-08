import { Router } from "express";
import { syllabusController } from "./controller";
import { roleBasedAuth } from "../../middleware/roleBasedAuth";

const router = Router();

// Public: lihat semua materi dari course
router.get("/course/:courseId", syllabusController.getByCourse);

// Protected: hanya mentor & admin bisa manage syllabus
router.post("/", roleBasedAuth(["ADMIN", "MENTOR"]), syllabusController.create);
router.put("/:id", roleBasedAuth(["ADMIN", "MENTOR"]), syllabusController.update);
router.delete("/:id", roleBasedAuth(["ADMIN"]), syllabusController.delete);

export default router;
