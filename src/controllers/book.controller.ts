import type { Request, Response, NextFunction } from "express";
import type { UUID } from "crypto";
import { bookService } from "../services/book.service.js";

export const createBook = async (req: Request, res: Response, next: NextFunction) => {
    const book = await bookService.createBook(req.body);
    res.status(201).json(book);
};

export const getBooks = async (req: Request, res: Response, next: NextFunction) => {
    const page = parseInt((req.query.page as string) ?? "1");
    let size = parseInt((req.query.size as string) ?? "10");
    const MAX_SIZE = 50;
    if (size > MAX_SIZE) size = MAX_SIZE;
    const books = await bookService.getPaginatedbooks(page, size);
    res.status(200).json(books);
};

export const getBookById = async (req: Request, res: Response, next: NextFunction) => {
    const id = req.params.id as UUID;
    const book = await bookService.findBookById(id);
    res.status(200).json(book);
};

export const deleteBook = async (req: Request, res: Response, next: NextFunction) => {
    const id = req.params.id as UUID;
    const book = await bookService.delete(id);
    res.status(200).json({ message: `Book deleted : ${book.id}` });
};

export const updateBook = async (req: Request, res: Response, next: NextFunction) => {
    const book = await bookService.updateBook(req.params.id as UUID, req.body);
    res.json(book);
};

export const patchBook = async (req: Request, res: Response, next: NextFunction) => {
    const book = await bookService.patchBook(req.params.id as UUID, req.body);
    res.json(book);
};
