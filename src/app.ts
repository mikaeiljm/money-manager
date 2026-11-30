import express from "express";
import { notFoundMiddleware, errorMiddleware } from "./middlewares/error.middleware.js";
import authRoutes from "./modules/auth/auth.routes.js"

const app = express();

app.use(express.json());

app.use("/api/auth", authRoutes)

app.use(notFoundMiddleware);
app.use(errorMiddleware);

export default app;