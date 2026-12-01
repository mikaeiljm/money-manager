import bcrypt from "bcryptjs";
import { prisma } from "../../database/prisma.js";
import { AppError } from "../../utils/app-error.js";
import type { RegisterInput, LoginInput } from "./auth.validation.js";
import jwt from "jsonwebtoken";
import { env } from "../../config/env.js";

export async function registerUser(input: RegisterInput) {
  const existing = await prisma.user.findUnique({
    where: { email: input.email },
  });

  if (existing) {
    throw new AppError("Email already exists", 409);
  }

  const hashedPassword = await bcrypt.hash(input.password, 10);

  const user = await prisma.user.create({
    data: {
      name: input.name,
      email: input.email,
      password: hashedPassword,
    },
    // Never return the password, even hashed
    select: { id: true, name: true, email: true, createdAt: true },
  });

  return user;
}

export async function loginUser(input: LoginInput) {
  const user = await prisma.user.findUnique({
    where: { email: input.email },
  });

  // Same message for unknown email and wrong password
  if (!user) {
    throw new AppError("Invalid email or password", 401);
  }

  const isPasswordCorrect = await bcrypt.compare(input.password, user.password);

  if (!isPasswordCorrect) {
    throw new AppError("Invalid email or password", 401);
  }

  const token = jwt.sign({ userId: user.id }, env.JWT_SECRET, {
    expiresIn: 60 * 60 * 24 * 7, // 7 days, in seconds
  });

  return {
    token,
    user: { id: user.id, name: user.name, email: user.email },
  };
}