import { cookies } from "next/headers";
import { SignJWT, jwtVerify } from "jose";
import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { AUTH_COOKIE } from "@/lib/constants";
import { prisma } from "@/lib/prisma";

type SessionPayload = {
  userId: string;
  role: "USER" | "ADMIN" | "DRIVER";
  email: string;
  fullName: string;
};

const secret = new TextEncoder().encode(process.env.JWT_SECRET || "luxride-dev-secret");

export async function hashPassword(password: string) {
  return bcrypt.hash(password, 10);
}

export async function comparePassword(password: string, hash: string) {
  return bcrypt.compare(password, hash);
}

export async function createSessionToken(payload: SessionPayload) {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(secret);
}

export async function verifySessionToken(token: string) {
  const { payload } = await jwtVerify(token, secret);
  return payload as SessionPayload;
}

export async function getSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(AUTH_COOKIE)?.value;

  if (!token) {
    return null;
  }

  try {
    return await verifySessionToken(token);
  } catch {
    return null;
  }
}

export async function getCurrentUser() {
  const session = await getSession();
  if (!session?.userId) {
    return null;
  }

  return prisma.user.findUnique({
    where: { id: session.userId },
    select: {
      id: true,
      fullName: true,
      email: true,
      phone: true,
      role: true,
      createdAt: true,
      avatar: true
    }
  });
}

export async function requireAuth() {
  const session = await getSession();
  if (!session) {
    redirect("/login");
  }
  return session;
}

export async function requireAdmin() {
  const session = await requireAuth();
  if (session.role !== "ADMIN") {
    redirect("/");
  }
  return session;
}

export async function requireApiAuth() {
  const session = await getSession();
  return session || null;
}

export async function requireApiAdmin() {
  const session = await getSession();
  if (!session || session.role !== "ADMIN") {
    return null;
  }
  return session;
}

export async function requireDriver() {
  const session = await requireAuth();
  if (session.role !== "DRIVER") {
    redirect("/");
  }
  return session;
}

export async function requireApiDriver() {
  const session = await getSession();
  if (!session || session.role !== "DRIVER") {
    return null;
  }
  return session;
}
