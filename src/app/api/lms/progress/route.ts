import { NextResponse } from "next/server";
import { z } from "zod";
import { requireUser } from "@/lib/auth";
import { setEnrollmentItemComplete } from "@/lib/lms";

const schema = z.object({
  enrollmentId: z.string().min(1),
  itemType: z.enum(["module", "masterclass"]),
  itemId: z.string().min(1),
  completed: z.boolean(),
});

export async function POST(request: Request) {
  const user = await requireUser();
  if (!user) return NextResponse.json({ error: "Sign in to update learning progress." }, { status: 401 });

  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid progress update." }, { status: 400 });

  const result = await setEnrollmentItemComplete({ ...parsed.data, userId: user.id });
  if (!result) return NextResponse.json({ error: "You do not have access to this learning item." }, { status: 403 });

  return NextResponse.json(result);
}
