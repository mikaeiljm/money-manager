import bcrypt from "bcryptjs";
import { prisma } from "../../database/prisma.js";
import { AppError } from "../../utils/app-error.js";
import type { RegisterInput } from "./auth.validation.js";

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