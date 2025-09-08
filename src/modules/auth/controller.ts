import { Request, Response } from "express";
import * as AuthService from "./service";
import { RegisterDto, LoginDto } from "./dto";

export const register = async (req: Request, res: Response) => {
    try {
        const data: RegisterDto = req.body;
        const result = await AuthService.register(data);
        res.status(201).json(result);
    } catch (err: any) {
        res.status(400).json({ error: err.message });
    }
};

export const login = async (req: Request, res: Response) => {
    try {
        const data: LoginDto = req.body;
        const result = await AuthService.login(data);
        res.json(result);
    } catch (err: any) {
        res.status(401).json({ error: err.message });
    }
};
