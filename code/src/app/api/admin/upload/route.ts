import { NextRequest, NextResponse } from "next/server";
import { requireAdminRequest } from "@/lib/adminGuard";
import { getAdminClient } from "@/lib/server/supabaseAdmin";
import { AuthError } from "@/lib/server/auth";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  try {
    // 1. Ensure requester is an admin
    await requireAdminRequest(request);

    // 2. Parse form data
    const formData = await request.formData();
    const file = formData.get("file") as File;
    const bucket = formData.get("bucket") as string || "Templates";
    const path = formData.get("path") as string;

    if (!file || !path) {
      return NextResponse.json({ error: "File and path are required." }, { status: 400 });
    }

    const adminClient = getAdminClient();

    // 3. Upload using admin client (bypasses RLS)
    const { data, error } = await adminClient.storage
      .from(bucket)
      .upload(path, file, {
        upsert: true,
        contentType: file.type,
      });

    if (error) {
      console.error("Supabase Storage Error:", error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    // 4. Get Public URL
    const { data: { publicUrl } } = adminClient.storage
      .from(bucket)
      .getPublicUrl(path);

    return NextResponse.json({ ok: true, url: publicUrl });
  } catch (error) {
    if (error instanceof AuthError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }
    console.error("Admin upload failed:", error);
    return NextResponse.json({ error: "Upload failed." }, { status: 500 });
  }
}
