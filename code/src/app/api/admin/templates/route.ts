import { NextRequest, NextResponse } from "next/server";
import { AuthError } from "@/lib/server/auth";
import { requireAdminRequest } from "@/lib/adminGuard";
import { getAdminClient } from "@/lib/server/supabaseAdmin";

export const runtime = "nodejs";

export async function PATCH(request: NextRequest) {
  try {
    await requireAdminRequest(request);

    const body = (await request.json()) as { 
      templateId?: string; 
      name?: string; 
      description?: string; 
      image_url?: string;
      is_premium?: boolean;
      default_config?: any;
    };
    
    if (!body.templateId) {
      return NextResponse.json({ error: "templateId is required." }, { status: 400 });
    }

    const updates: any = {
      updated_at: new Date().toISOString(),
    };
    
    if (body.name) updates.name = body.name;
    if (body.description !== undefined) updates.description = body.description;
    if (body.image_url !== undefined) updates.image_url = body.image_url;
    if (typeof body.is_premium === "boolean") updates.is_premium = body.is_premium;
    if (body.default_config !== undefined) updates.default_config = body.default_config;

    const adminClient = getAdminClient();
    
    const { data, error } = await adminClient
      .from("templates")
      .update(updates)
      .eq("id", body.templateId)
      .select();

    if (error) {
      throw error;
    }

    return NextResponse.json({ ok: true, data });
  } catch (error) {
    if (error instanceof AuthError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }

    console.error("Failed to update template:", error);
    return NextResponse.json({ error: "Failed to update template." }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    await requireAdminRequest(request);

    const body = (await request.json()) as { 
      name: string; 
      description?: string; 
      image_url?: string;
      is_premium?: boolean;
      default_config?: any;
    };
    
    if (!body.name) {
      return NextResponse.json({ error: "Name is required." }, { status: 400 });
    }

    const adminClient = getAdminClient();
    
    const { data, error } = await adminClient
      .from("templates")
      .insert([{
        name: body.name,
        description: body.description || "",
        image_url: body.image_url || "",
        is_premium: !!body.is_premium,
        default_config: body.default_config || {},
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      }])
      .select();

    if (error) {
      throw error;
    }

    return NextResponse.json({ ok: true, data: data[0] });
  } catch (error) {
    if (error instanceof AuthError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }

    console.error("Failed to create template:", error);
    return NextResponse.json({ error: "Failed to create template." }, { status: 500 });
  }
}
