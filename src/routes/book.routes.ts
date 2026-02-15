import express from "express";
import {
    createBook,
    deleteBook,
    getBookById,
    getBooks,
    patchBook,
    updateBook,
} from "../controllers/book.controller.js";
import { validate } from "../middlewares/validate.middleware.js";
import {
    createOrUpdateBookSchema,
    patchBookSchema,
} from "../validators/book.schema.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { authenticate } from "../middlewares/auth.middleware.js";
import { authorize } from "../middlewares/authorize.middleware.js";

const router = express.Router();

router.post(
    "/",
    authenticate,
    validate(createOrUpdateBookSchema),
    asyncHandler(createBook),
);
router.get("/", asyncHandler(getBooks));
router.get("/:id", asyncHandler(getBookById));
router.delete(
    "/:id",
    authenticate,
    authorize("ADMIN"),
    asyncHandler(deleteBook),
);
router.patch("/:id", validate(patchBookSchema), asyncHandler(patchBook));
router.put(
    "/:id",
    validate(createOrUpdateBookSchema),
    asyncHandler(updateBook),
);

export default router;
