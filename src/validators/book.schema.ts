import { z } from "zod";

export const createOrUpdateBookSchema = z.object({
    title: z.string().min(1),
    author: z.string().min(1),
});

export const patchBookSchema = z.object({
    title: z.string().min(1).optional(),
    author: z.string().min(1).optional(),
});
