import { NextRequest, NextResponse } from "next/server";
import { getAdminClient } from "@/lib/server/supabaseAdmin";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, email, display_name, student_email, is_student, plan } = body;

    if (!id) {
      return NextResponse.json({ error: "id is required" }, { status: 400 });
    }

    const adminClient = getAdminClient();
    if (!adminClient) {
      return NextResponse.json({ error: "Admin client not configured" }, { status: 500 });
    }

    const { data, error } = await adminClient
      .from("users")
      .upsert({
        id,
        email,
        display_name,
        student_email,
        is_student,
        plan,
      })
      .select()
      .maybeSingle();

    if (error) {
      console.error("[profile] Failed to upsert user profile:", error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ data });
  } catch (err) {
    console.error("[profile] Error processing request:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
