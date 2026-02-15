import { pool } from "../db/db.js";
import { AppError } from "../errors/app.error.js";
import type { User } from "../models/user.js";

export const userRepository = {
    async save(user: User) {
        const { id, email, password, role } = user;

        await pool.query(
            "INSERT INTO users(id, email, password, role) VALUES ($1, $2, $3, $4)",
            [id, email, password, role],
        );

        return user;
    },

    async findUserByEmail(email: string) {
        const result = await pool.query(
            "SELECT * FROM users WHERE email = $1",
            [email],
        );

        if (result.rows.length === 0) {
            throw new AppError("Invalid Credentials", 404);
        }

        return result.rows[0];
    },
};
