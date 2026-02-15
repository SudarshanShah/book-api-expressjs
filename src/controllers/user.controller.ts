import type { Request, Response } from "express";
import { userService } from "../services/user.service.js";

export const register = async (req: Request, res: Response) => {
    await userService.register(req.body.email, req.body.password);
    res.status(201).json({ message: "User registered" });
};

export const login = async (req: Request, res: Response) => {
    const token = await userService.login(req.body.email, req.body.password);
    res.json({ token });
};
