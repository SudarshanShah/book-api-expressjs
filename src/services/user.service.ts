import { userRepository } from "../repositories/user.repository.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import { AppError } from "../errors/app.error.js";

const JWT_SECRET = "super-secret-key";

export const userService = {
    async register(email: string, password: string) {
        const hash = await bcrypt.hash(password, 10);

        const user = {
            id: crypto.randomUUID(),
            email,
            password: hash,
            role: "USER",
        };

        return userRepository.save(user);
    },

    async login(email: string, password: string) {
        if (!email || !password) {
            throw new AppError("Email and password are required", 400);
        }
        const user = await userRepository.findUserByEmail(email);
        console.log("user = ", user);
        const match = await bcrypt.compare(password, user.password);
        if (!match) {
            throw new AppError("Invalid credentials", 401);
        }

        const token = jwt.sign({ sub: user.id, role: user.role }, JWT_SECRET, {
            expiresIn: "1h",
        });

        return token;
    },
};
