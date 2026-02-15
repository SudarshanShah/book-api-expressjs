import express from "express";
import bookRoutes from "./routes/book.routes.js";
import userRoutes from "./routes/user.routes.js";
import { errorHandler } from "./middlewares/error.middleware.js";
import { logger } from "./middlewares/logger.middleware.js";

const app = express();
app.use(express.json());

app.use(logger);

app.use("/", userRoutes);
app.use("/books", bookRoutes);

app.use(errorHandler);

export default app;
