import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import {
  getMockEmployeeById,
  updateMockEmployeeStatus,
} from "@/lib/mock-employees-db";

const EMPLOYEE_ID_PATTERN = /^[A-Za-z0-9_-]{3,32}$/;

const patchStatusSchema = z.object({
  status: z.enum(["Active", "Inactive"], {
    error: "Status must be either 'Active' or 'Inactive'.",
  }),
});

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(_request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  const trimmedId = decodeURIComponent(id ?? "").trim();

  if (!EMPLOYEE_ID_PATTERN.test(trimmedId)) {
    return NextResponse.json(
      { error: "Invalid employee ID format.", code: "INVALID_EMPLOYEE_ID" },
      { status: 400 }
    );
  }

  const employee = getMockEmployeeById(trimmedId);
  if (!employee) {
    return NextResponse.json(
      {
        error: `Employee '${trimmedId}' not found.`,
        code: "EMPLOYEE_NOT_FOUND",
      },
      { status: 404 }
    );
  }

  return NextResponse.json({ employee }, { status: 200 });
}

export async function PATCH(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  const trimmedId = decodeURIComponent(id ?? "").trim();

  if (!EMPLOYEE_ID_PATTERN.test(trimmedId)) {
    return NextResponse.json(
      { error: "Invalid employee ID format.", code: "INVALID_EMPLOYEE_ID" },
      { status: 400 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body.", code: "INVALID_JSON" },
      { status: 400 }
    );
  }

  const parsed = patchStatusSchema.safeParse(body);
  if (!parsed.success) {
    const message =
      parsed.error.issues[0]?.message ??
      "Status must be either 'Active' or 'Inactive'.";
    return NextResponse.json(
      { error: message, code: "INVALID_STATUS" },
      { status: 400 }
    );
  }

  const existing = getMockEmployeeById(trimmedId);
  if (!existing) {
    return NextResponse.json(
      {
        error: `Employee '${trimmedId}' not found.`,
        code: "EMPLOYEE_NOT_FOUND",
      },
      { status: 404 }
    );
  }

  if (existing.status === "On Leave" || existing.status === "Probation") {
    return NextResponse.json(
      {
        error: `Cannot toggle status for ${existing.fullName} (${trimmedId}) while current status is '${existing.status}'.`,
        code: "STATUS_LOCKED",
        currentStatus: existing.status,
      },
      { status: 409 }
    );
  }

  const updated = updateMockEmployeeStatus(trimmedId, parsed.data.status);
  if (!updated) {
    return NextResponse.json(
      {
        error: `Employee '${trimmedId}' not found.`,
        code: "EMPLOYEE_NOT_FOUND",
      },
      { status: 404 }
    );
  }

  return NextResponse.json(
    {
      employee: updated,
      previousStatus: existing.status,
      updatedAt: new Date().toISOString(),
      message: `Employee ${updated.fullName} (${updated.id}) status updated to ${updated.status}.`,
    },
    { status: 200 }
  );
}
