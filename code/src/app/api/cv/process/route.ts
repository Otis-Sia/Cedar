import { NextRequest, NextResponse } from "next/server";
import { processCV } from "@/services/cvProcessor.service";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();

    const file = formData.get("file") as File;

    if (!file) {
      return NextResponse.json(
        { error: "No file uploaded" },
        { status: 400 }
      );
    }

    const result = await processCV(file);

    return NextResponse.json(result);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Failed to process CV" },
      { status: 500 }
    );
  }
}