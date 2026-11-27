import { NextResponse } from "next/server";
import { analyzeReporterPhoto } from "@/lib/gemini";

export async function POST(request: Request) {
  try {
    const { photoBase64 } = await request.json();

    if (!photoBase64) {
      return NextResponse.json(
        { success: false, error: "Photo data required" },
        { status: 400 }
      );
    }

    const analysis = await analyzeReporterPhoto(photoBase64);

    return NextResponse.json({
      success: true,
      analysis,
    });
  } catch (error) {
    console.error("Error analyzing photo:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Photo analysis failed",
        analysis: {
          is_usable: true,
          face_visible: true,
          image_clear: true,
          lighting: "good",
          blur_level: "low",
          issues: [],
          recommendation: "Fallback acceptance",
        },
      },
      { status: 200 }
    );
  }
}
