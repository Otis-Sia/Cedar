import { NextRequest, NextResponse } from "next/server";
import { updateUserProfile } from "@/services/input.service";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const result = await updateUserProfile(body);

    return NextResponse.json(result);
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to update profile" },
      { status: 500 }
    );
  }
}