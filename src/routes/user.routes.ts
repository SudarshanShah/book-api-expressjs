import express from "express";
import { asyncHandler } from "../utils/asyncHandler.js";
import { login, register } from "../controllers/user.controller.js";

const router = express.Router();

router.post("/register", asyncHandler(register));
router.post("/login", asyncHandler(login));

export default router;
