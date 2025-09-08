import { Request, Response } from "express";
import { syllabusService } from "./service";

export const syllabusController = {
    async getByCourse(req: Request, res: Response) {
        const { courseId } = req.params;
        const syllabus = await syllabusService.getByCourse(courseId);
        res.json(syllabus);
    },

    async create(req: Request, res: Response) {
        const syllabus = await syllabusService.create(req.body);
        res.status(201).json(syllabus);
    },

    async update(req: Request, res: Response) {
        const { id } = req.params;
        const syllabus = await syllabusService.update(id, req.body);
        res.json(syllabus);
    },

    async delete(req: Request, res: Response) {
        const { id } = req.params;
        await syllabusService.delete(id);
        res.json({ message: "Syllabus deleted" });
    },
};
