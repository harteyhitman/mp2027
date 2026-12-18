import { NextResponse } from "next/server";
import { z } from "zod";
import { authenticate, hashPassword } from "@/lib/auth";
import { ensureProgressForEnrollment } from "@/lib/lms";
import { prisma } from "@/lib/prisma";
import { verifyPassword } from "@/lib/password";

const schema = z.object({
  reference: z.string().min(3),
  email: z.string().email(),
  password: z.string().min(8).max(128),
  name: z.string().optional().default(""),
});

export async function POST(request: Request) {
  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Enter your enrolment reference, email, and a password of at least 8 characters." }, { status: 400 });
  }

  const { reference, email, password, name } = parsed.data;
  const normalizedEmail = email.toLowerCase();
  const enrollment = await prisma.enrollment.findUnique({ where: { reference } });
  if (!enrollment || enrollment.email.toLowerCase() !== normalizedEmail) {
    return NextResponse.json({ error: "We could not match that enrolment reference and email." }, { status: 404 });
  }
  if (enrollment.status !== "active") {
    return NextResponse.json({ error: "LMS access is available after payment is confirmed." }, { status: 403 });
  }

  let user = await prisma.user.findUnique({ where: { email: normalizedEmail } });
  if (user) {
    if (!verifyPassword(password, user.passwordHash)) {
      return NextResponse.json({ error: "An account already exists for this email. Sign in to the LMS instead." }, { status: 401 });
    }
  } else {
    user = await prisma.user.create({
      data: {
        email: normalizedEmail,
        name: name || enrollment.learnerName,
        phone: enrollment.phone,
        role: "learner",
        passwordHash: hashPassword(password),
      },
    });
  }

  await prisma.enrollment.update({
    where: { id: enrollment.id },
    data: { userId: user.id, accessActivatedAt: enrollment.accessActivatedAt ?? new Date() },
  });
  await ensureProgressForEnrollment(enrollment.id, user.id);

  const sessionUser = await authenticate(normalizedEmail, password);
  if (!sessionUser) {
    return NextResponse.json({ error: "Account activated, but sign-in failed. Please try logging in." }, { status: 500 });
  }

  return NextResponse.json({ user: { id: sessionUser.id, name: sessionUser.name, email: sessionUser.email, role: sessionUser.role } });
}
