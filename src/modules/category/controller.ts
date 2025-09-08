import { Request, Response } from 'express';
import { CategoryService } from './service';
import { CreateCategoryDto, UpdateCategoryDto } from './dto';

const categoryService = new CategoryService();

export class CategoryController {
    async getAll(req: Request, res: Response) {
        const categories = await categoryService.getAll();
        res.json(categories);
    }

    async getById(req: Request, res: Response) {
        const { id } = req.params;
        const category = await categoryService.getById(id);
        if (!category) return res.status(404).json({ message: 'Category not found' });
        res.json(category);
    }

    async create(req: Request, res: Response) {
        const payload: CreateCategoryDto = req.body;
        const category = await categoryService.create(payload);
        res.status(201).json(category);
    }

    async update(req: Request, res: Response) {
        const { id } = req.params;
        const payload: UpdateCategoryDto = req.body;
        const category = await categoryService.update(id, payload);
        res.json(category);
    }

    async delete(req: Request, res: Response) {
        const { id } = req.params;
        await categoryService.delete(id);
        res.status(204).send();
    }
}
