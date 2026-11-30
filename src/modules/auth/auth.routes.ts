import { Router } from "express";
import { validate } from "../../middlewares/validate.middleware.js";
import { register } from "./auth.controller.js";
import { registerSchema } from "./auth.validation.js";

const router = Router();

router.post("/register", validate(registerSchema), register);

export default router;