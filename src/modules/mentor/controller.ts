import { Request, Response } from 'express';
import { MentorService } from './service';
import { CreateMentorDto, UpdateMentorDto } from './dto';

const service = new MentorService();

export class MentorController {
    async create(req: Request, res: Response) {
        try {
            const dto = req.body as CreateMentorDto;
            const result = await service.create(dto);
            res.status(201).json({ data: result });
        } catch (e: any) {
            res.status(400).json({ message: e.message });
        }
    }

    async list(req: Request, res: Response) {
        const data = await service.list();
        res.json({ data });
    }

    async getById(req: Request, res: Response) {
        const { id } = req.params;
        const data = await service.getById(id);
        res.json({ data });
    }

    async update(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const dto = req.body as UpdateMentorDto;
            const data = await service.update(id, dto);
            res.json({ data });
        } catch (e: any) {
            res.status(400).json({ message: e.message });
        }
    }

    async remove(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const data = await service.delete(id);
            res.json({ data });
        } catch (e: any) {
            res.status(400).json({ message: e.message });
        }
    }
}
