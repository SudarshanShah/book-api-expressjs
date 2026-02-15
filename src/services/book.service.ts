import type { UUID } from "crypto";
import { AppError } from "../errors/app.error.js";
import type { Book } from "../models/book.js";
import { bookRepository } from "../repositories/book.repository.js";

export const bookService = {
    async getAllBooks() {
        return await bookRepository.findAll();
    },

    async getPaginatedbooks(page: number, size: number) {
        if (page < 1 || size < 1) {
            throw new AppError("Invalid pagination parameters", 400);
        }

        const offset = (page - 1) * size;

        const [data, total] = await Promise.all([
            bookRepository.findPage(size, offset),
            bookRepository.count(),
        ]);

        return {
            data,
            page,
            size,
            total,
        };
    },

    async createBook(data: Book) {
        const book: Book = {
            id: crypto.randomUUID(),
            title: data.title,
            author: data.author,
        };
        return await bookRepository.save(book);
    },

    async findBookById(id: UUID) {
        return await bookRepository.findById(id);
    },

    async delete(id: UUID) {
        return await bookRepository.deleteTrans(id);
    },

    async updateBook(id: UUID, data: { title: string; author: string }) {
        return await bookRepository.update(id, data);
    },

    async patchBook(id: UUID, data: { title: string; author: string }) {
        return await bookRepository.patch(id, data);
    },
};
