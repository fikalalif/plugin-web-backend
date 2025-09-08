import { Request, Response } from 'express';
import { CourseService } from './service';
import { CreateCourseDto, UpdateCourseDto } from './dto';

const service = new CourseService();

export class CourseController {
    async create(req: Request, res: Response) {
        try {
            const dto = req.body as CreateCourseDto;
            const data = await service.create(dto);
            res.status(201).json({ data });
        } catch (e: any) {
            res.status(400).json({ message: e.message });
        }
    }

    async list(req: Request, res: Response) {
        try {
            const data = await service.list();
            res.json({ data });
        } catch (e: any) {
            res.status(500).json({ message: e.message });
        }
    }

    async getById(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const data = await service.getById(id);
            if (!data) return res.status(404).json({ message: 'Course not found' });
            res.json({ data });
        } catch (e: any) {
            res.status(500).json({ message: e.message });
        }
    }

    async update(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const dto = req.body as UpdateCourseDto;
            const requester = { id: (req as any).user.id, role: (req as any).user.role, name: (req as any).user.name };
            const data = await service.update(id, dto, requester);
            res.json({ data });
        } catch (e: any) {
            res.status(403).json({ message: e.message });
        }
    }

    async remove(req: Request, res: Response) {
        try {
            const { id } = req.params;
            await service.delete(id);
            res.json({ message: 'Course deleted' });
        } catch (e: any) {
            res.status(400).json({ message: e.message });
        }
    }
}
