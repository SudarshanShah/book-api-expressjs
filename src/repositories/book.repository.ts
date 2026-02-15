import type { UUID } from "crypto";
import { pool } from "../db/db.js";
import { AppError } from "../errors/app.error.js";
import type { Book } from "../models/book.js";

export const bookRepository = {
    async findAll() {
        const result = await pool.query("SELECT * FROM books");
        return result.rows;
    },

    async save(book: Book) {
        const { id, title, author } = book;

        await pool.query(
            "INSERT INTO books (id, title, author) VALUES ($1, $2, $3)",
            [id, title, author],
        );

        return book;
    },

    async findById(id: UUID) {
        const result = await pool.query("SELECT * FROM books WHERE id = $1", [
            id,
        ]);

        if (result.rows.length === 0) {
            throw new AppError("Book Not found", 404);
        }

        return result.rows[0];
    },

    async delete(id: UUID) {
        const result = await pool.query(
            "DELETE FROM books WHERE id = $1 RETURNING *",
            [id],
        );

        if (result.rowCount === 0) {
            throw new AppError("Book not found", 404);
        }

        return result.rows[0];
    },

    async deleteTrans(id: UUID) {
        const client = await pool.connect();

        try {
            await client.query("BEGIN");

            const bookResult = await client.query(
                "SELECT * FROM books WHERE id = $1",
                [id],
            );

            if (bookResult.rows.length === 0) {
                throw new AppError("Book not found", 404);
            }

            const book = bookResult.rows[0];

            await client.query("DELETE FROM books WHERE id = $1", [id]);

            await client.query(
                "INSERT INTO deleted_books (id, title) VALUES ($1, $2)",
                [book.id, book.title],
            );

            await client.query("COMMIT");
            return book;
        } catch (err) {
            await client.query("ROLLBACK");
            throw err;
        } finally {
            client.release();
        }
    },

    async update(id: UUID, data: { title: string; author: string }) {
        const book = this.findById(id);

        book.title = data.title;
        book.author = data.author;

        await pool.query(
            "UPDATE books SET title = $1, author = $2 where id = $3",
            [id, book.title, book.author],
        );

        const bookResult = await pool.query(
            "SELECT * FROM books WHERE id = $1",
            [id],
        );

        return bookResult.rows[0];
    },

    async patch(id: UUID, data: { title: string; author: string }) {
        const book = this.findById(id);
        if (data.title) {
            book.title = data.title;
        }
        if (data.author) {
            book.author = data.author;
        }

        await pool.query(
            "UPDATE books SET title = COALESCE($1, title), author = COALESCE($2, author) where id = $3",
            [id, book.title, book.author],
        );

        const bookResult = await pool.query(
            "SELECT * FROM books WHERE id = $1",
            [id],
        );

        return book;
    },

    async findPage(limit, offset) {
        const result = await pool.query(
            "SELECT * FROM books ORDER BY title LIMIT $1 OFFSET $2",
            [limit, offset],
        );
        return result.rows;
    },

    async count() {
        const result = await pool.query("SELECT COUNT(*) FROM books");
        return Number(result.rows[0].count);
    },
};
