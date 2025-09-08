import { Request, Response } from 'express';
import { EnrollmentService } from './service';
import { CreateEnrollmentDto, UpdateEnrollmentStatusDto } from './dto';
import {AuthRequest} from "../../middleware/authMiddleware";

const service = new EnrollmentService();

export class EnrollmentController {
    // 1) Enrollment course untuk member (public)
    async enroll(req: Request, res: Response) {
        try {
            const dto = req.body as CreateEnrollmentDto;
            const data = await service.enroll(dto);
            res.status(201).json({ message: 'Enrollment berhasil', data });
        } catch (e: any) {
            res.status(400).json({ message: e.message });
        }
    }

    // 2) Melihat member yang mendaftar per course (mentor, admin)
    async listByCourse(req: Request, res: Response) {
        try {
            const { courseId } = req.params;
            const requester = {
                id: (req as any).user.id,
                role: (req as any).user.role,
                name: (req as any).user.name,
            };
            const data = await service.listByCourse(courseId, requester);
            res.json({ data });
        } catch (e: any) {
            res.status(403).json({ message: e.message });
        }
    }

    // 3) Mengubah status pendaftaran (mentor, admin)
    async updateStatus(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const dto = req.body as UpdateEnrollmentStatusDto;
            const requester = {
                id: (req as any).user.id,
                role: (req as any).user.role,
                name: (req as any).user.name,
            };
            const data = await service.updateStatus(id, dto, requester);
            res.json({ message: 'Status diperbarui', data });
        } catch (e: any) {
            res.status(403).json({ message: e.message });
        }
    }

    // 4) Member lihat enrollment miliknya
    async getMine(req: Request, res: Response) {
        try {
            const userId = (req as any).user.id;
            const result = await service.getMine(userId);
            res.json({ data: result });
        } catch (e: any) {
            res.status(400).json({ message: e.message });
        }
    }

    static async getAll(req: AuthRequest, res: Response) {
        try {
            if (!req.user) {
                return res.status(401).json({ message: "Unauthorized" });
            }

            const filter = {
                status: req.query.status as string,
                courseId: req.query.courseId as string,
                userId: req.query.userId as string,
            };

            const result = await service.listAll(req.user, filter);
            return res.json(result);
        } catch (err: any) {
            if (err.message === "FORBIDDEN") {
                return res.status(403).json({ message: "Forbidden" });
            }
            console.error(err);
            return res.status(500).json({ message: "Internal Server Error" });
        }
    }
}
