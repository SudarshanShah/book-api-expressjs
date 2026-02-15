import type { UUID } from "crypto";

export type Book = {
    id?: UUID;
    title: string;
    author: string;
};
