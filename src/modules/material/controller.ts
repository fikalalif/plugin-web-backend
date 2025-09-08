import { Request, Response } from 'express';
import { MaterialService } from './service';
import { CreateMaterialDto, UpdateMaterialDto } from './dto';

const service = new MaterialService();

export class MaterialController {
    async create(req: Request, res: Response) {
        try {
            const { courseId, title, content, order } = req.body;
            const dto: CreateMaterialDto = { courseId, title, content, order: Number(order) };
            // file from multer: req.file.buffer
            const file = (req as any).file;
            const material = await service.create(dto, file?.buffer, file?.originalname);
            res.status(201).json({ data: material });
        } catch (e: any) {
            res.status(400).json({ message: e.message });
        }
    }

    async update(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const { title, content, order } = req.body;
            const dto: UpdateMaterialDto = { title, content, order: order ? Number(order) : undefined };
            const file = (req as any).file;
            const updated = await service.update(id, dto, file?.buffer, file?.originalname);
            res.json({ data: updated });
        } catch (e: any) {
            res.status(400).json({ message: e.message });
        }
    }

    async remove(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const deleted = await service.delete(id);
            res.json({ data: deleted });
        } catch (e: any) {
            res.status(400).json({ message: e.message });
        }
    }

    async listByCourse(req: Request, res: Response) {
        try {
            const { courseId } = req.params;
            const items = await service.listByCourse(courseId);
            res.json({ data: items });
        } catch (e: any) {
            res.status(400).json({ message: e.message });
        }
    }

    async getById(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const item = await service.getById(id);
            res.json({ data: item });
        } catch (e: any) {
            res.status(400).json({ message: e.message });
        }
    }
}
