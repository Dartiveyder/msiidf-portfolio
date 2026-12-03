import { timingSafeEqual } from "crypto";
import { readFile } from "fs/promises";
import { join } from "path";
import { NextResponse } from "next/server";

// Files never live under /public — they're only readable here, after the password check below.
// Each path is a literal join() call (not built from a variable) so Next's file tracer can scope
// the serverless bundle to just these two files instead of tracing the whole project.
const PROTECTED_SLUGS = ["flow", "jobfy"] as const;

function readProtectedFile(slug: (typeof PROTECTED_SLUGS)[number]) {
  switch (slug) {
    case "flow":
      return { filename: "flow-project.pdf", bytes: readFile(join(process.cwd(), "private", "flow-project.pdf")) };
    case "jobfy":
      return { filename: "jobfy-project.pdf", bytes: readFile(join(process.cwd(), "private", "jobfy-project.pdf")) };
  }
}

function passwordMatches(input: string, expected: string) {
  const a = Buffer.from(input);
  const b = Buffer.from(expected);
  // Compare equal-length buffers first so timingSafeEqual never throws on a length mismatch,
  // while still taking constant time with respect to the (fixed-length) expected password.
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export async function POST(request: Request) {
  const expectedPassword = process.env.REQUEST_ACCESS_PASSWORD;
  if (!expectedPassword) {
    return NextResponse.json({ error: "not configured" }, { status: 500 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid request" }, { status: 400 });
  }

  const { slug, password } = (body ?? {}) as { slug?: unknown; password?: unknown };
  if (typeof slug !== "string" || typeof password !== "string") {
    return NextResponse.json({ error: "invalid request" }, { status: 400 });
  }

  if (!PROTECTED_SLUGS.includes(slug as (typeof PROTECTED_SLUGS)[number])) {
    return NextResponse.json({ error: "not found" }, { status: 404 });
  }

  if (!passwordMatches(password, expectedPassword)) {
    return NextResponse.json({ error: "wrong password" }, { status: 401 });
  }

  const file = readProtectedFile(slug as (typeof PROTECTED_SLUGS)[number]);
  const bytes = await file.bytes;
  return new NextResponse(bytes, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${file.filename}"`,
      "Cache-Control": "no-store",
    },
  });
}
