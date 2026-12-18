import { NextResponse } from "next/server";
import { Prisma } from "@/generated/prisma/client";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

type FieldType = "string" | "number" | "boolean";

const editableFields: Record<string, Record<string, FieldType>> = {
  programmes: {
    title: "string", category: "string", level: "string", duration: "string", format: "string",
    summary: "string", overview: "string", audience: "string", schedule: "string",
    priceLabel: "string", priceAmount: "number", currency: "string", imageTone: "string", imageUrl: "string",
    featured: "boolean", status: "string",
  },
  masterclasses: {
    title: "string", category: "string", level: "string", summary: "string", description: "string",
    dateLabel: "string", timeLabel: "string", duration: "string", format: "string",
    priceLabel: "string", priceAmount: "number", currency: "string", imageUrl: "string", status: "string", featured: "boolean",
  },
  facilitators: {
    name: "string", title: "string", organization: "string", bio: "string", photoTone: "string", photoUrl: "string", featured: "boolean",
  },
  learningpaths: {
    title: "string", summary: "string", audience: "string", duration: "string", level: "string", featured: "boolean",
  },
  resources: {
    title: "string", type: "string", category: "string", excerpt: "string", content: "string", fileUrl: "string", featured: "boolean",
  },
  events: {
    title: "string", type: "string", dateLabel: "string", location: "string", description: "string", ctaLabel: "string", published: "boolean",
  },
  testimonials: {
    name: "string", role: "string", programme: "string", quote: "string", outcome: "string", photoUrl: "string", featured: "boolean", order: "number",
  },
  successstories: {
    name: "string", role: "string", programme: "string", quote: "string", outcome: "string", challenge: "string", result: "string", photoUrl: "string", featured: "boolean",
  },
  coursemodules: {
    title: "string", summary: "string", content: "string", videoUrl: "string", resourceUrl: "string",
    durationMinutes: "number", order: "number", published: "boolean",
  },
  announcements: {
    title: "string", body: "string", published: "boolean",
  },
  assignments: {
    title: "string", programmeName: "string", description: "string", dueDate: "string", status: "string", programmeId: "string",
  },
  submissions: {
    status: "string", score: "number", feedback: "string",
  },
  users: {
    name: "string", role: "string", phone: "string",
  },
  enquiries: {
    status: "string",
  },
  enrollments: {
    status: "string", learnerName: "string", email: "string", phone: "string", cohort: "string",
  },
  payments: {
    status: "string", method: "string", provider: "string", receiptUrl: "string", failureReason: "string", amount: "number", currency: "string",
  },
};

function cleanData(type: string, body: Record<string, unknown>) {
  const allowed = editableFields[type];
  if (!allowed) return null;
  const data: Record<string, string | number | boolean> = {};
  for (const [key, fieldType] of Object.entries(allowed)) {
    const value = body[key];
    if (value === undefined) continue;
    if (fieldType === "boolean") data[key] = value === true || value === "true" || value === 1;
    else if (fieldType === "number") data[key] = Number(value);
    else data[key] = String(value).slice(0, 10000);
  }
  return data;
}

export async function PATCH(request: Request, { params }: { params: Promise<{ type: string }> }) {
  const admin = await requireUser("admin");
  if (!admin) return NextResponse.json({ error: "Admin access required." }, { status: 403 });

  const { type } = await params;
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object" || typeof body.id !== "string") {
    return NextResponse.json({ error: "Content id is required." }, { status: 400 });
  }

  const data = cleanData(type, body as Record<string, unknown>);
  if (!data || Object.keys(data).length === 0) {
    return NextResponse.json({ error: "No editable fields supplied." }, { status: 400 });
  }

  try {
    switch (type) {
      case "programmes":
        await prisma.programme.update({ where: { id: body.id }, data: data as Prisma.ProgrammeUpdateInput });
        break;
      case "masterclasses":
        await prisma.masterclass.update({ where: { id: body.id }, data: data as Prisma.MasterclassUpdateInput });
        break;
      case "facilitators":
        await prisma.facilitator.update({ where: { id: body.id }, data: data as Prisma.FacilitatorUpdateInput });
        break;
      case "learningpaths":
        await prisma.learningPath.update({ where: { id: body.id }, data: data as Prisma.LearningPathUpdateInput });
        break;
      case "resources":
        await prisma.resource.update({ where: { id: body.id }, data: data as Prisma.ResourceUpdateInput });
        break;
      case "events":
        await prisma.eventItem.update({ where: { id: body.id }, data: data as Prisma.EventItemUpdateInput });
        break;
      case "testimonials":
        await prisma.testimonial.update({ where: { id: body.id }, data: data as Prisma.TestimonialUpdateInput });
        break;
      case "successstories":
        await prisma.successStory.update({ where: { id: body.id }, data: data as Prisma.SuccessStoryUpdateInput });
        break;
      case "coursemodules":
        await prisma.courseModule.update({ where: { id: body.id }, data: data as Prisma.CourseModuleUpdateInput });
        break;
      case "announcements":
        await prisma.announcement.update({ where: { id: body.id }, data: data as Prisma.AnnouncementUpdateInput });
        break;
      case "assignments":
        await prisma.assignment.update({ where: { id: body.id }, data: data as Prisma.AssignmentUpdateInput });
        break;
      case "submissions":
        await prisma.assignmentSubmission.update({ where: { id: body.id }, data: data as Prisma.AssignmentSubmissionUpdateInput });
        break;
      case "users":
        await prisma.user.update({ where: { id: body.id }, data: data as Prisma.UserUpdateInput });
        break;
      case "enquiries":
        await prisma.enquiry.update({ where: { id: body.id }, data: data as Prisma.EnquiryUpdateInput });
        break;
      case "enrollments":
        await prisma.enrollment.update({ where: { id: body.id }, data: data as Prisma.EnrollmentUpdateInput });
        break;
      case "payments":
        await prisma.payment.update({ where: { id: body.id }, data: data as Prisma.PaymentUpdateInput });
        break;
      default:
        return NextResponse.json({ error: "Unknown content type." }, { status: 404 });
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Unable to update content." }, { status: 500 });
  }
}
