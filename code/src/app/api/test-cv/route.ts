import { NextRequest, NextResponse } from "next/server";
import { processCV } from "@/services/cvProcessor.service";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();

    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "File missing" },
        { status: 400 }
      );
    }

    const result = await processCV(file);

    return NextResponse.json(result);
  } catch (error) {
    console.error("CV PROCESS ERROR:", error);

return NextResponse.json(
  {
    error: String(error),
  },
  { status: 500 }
);
  }
}