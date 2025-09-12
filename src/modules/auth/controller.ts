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

// 🔹 Google Login Controller
export const googleLogin = async (req: Request, res: Response) => {
  try {
    const { access_token } = req.body;
    if (!access_token) {
      return res.status(400).json({ error: "access_token required" });
    }

    const result = await AuthService.googleLogin(access_token);
    res.json(result);
  } catch (err: any) {
    res.status(401).json({ error: err.message });
  }
};
