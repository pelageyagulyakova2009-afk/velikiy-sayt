import { getLessons } from "@/lib/lessons";
import { NextResponse } from "next/server";

export function GET() {
  return NextResponse.json({ lessons: getLessons() });
}
