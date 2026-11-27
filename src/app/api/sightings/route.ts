import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { analyzeSightingMatch } from "@/lib/gemini";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      caseId,
      applicationId,
      witnessName,
      witnessContact,
      witnessEmail,
      sightingLocation,
      landmark,
      sightingDate,
      sightingTime,
      description,
      sightingPhotoUrl,
    } = body;

    if (!witnessContact || !sightingLocation || !description) {
      return NextResponse.json(
        { success: false, error: "Contact number, location and description are mandatory." },
        { status: 400 }
      );
    }

    // Find the case
    let targetCase = null;
    if (caseId) {
      targetCase = await prisma.case.findUnique({ where: { id: Number(caseId) } });
    } else if (applicationId) {
      targetCase = await prisma.case.findUnique({ where: { applicationId } });
    }

    if (!targetCase) {
      return NextResponse.json(
        { success: false, error: "Target missing person case not found." },
        { status: 404 }
      );
    }

    // Call Gemini AI Sighting Consistency Analysis
    const aiAnalysis = await analyzeSightingMatch(targetCase, {
      description,
      location: sightingLocation,
      date: sightingDate || new Date().toISOString().split("T")[0],
      photoBase64: sightingPhotoUrl,
    });

    const newSighting = await prisma.sighting.create({
      data: {
        caseId: targetCase.id,
        witnessName: witnessName || "Anonymous Citizen",
        witnessContact: witnessContact.trim(),
        witnessEmail: witnessEmail || null,
        sightingLocation: sightingLocation.trim(),
        landmark: landmark || null,
        sightingDate: sightingDate || new Date().toISOString().split("T")[0],
        sightingTime: sightingTime || null,
        description: description.trim(),
        sightingPhotoUrl: sightingPhotoUrl || null,
        status: "PENDING_VERIFICATION",
        aiAnalysisJson: JSON.stringify(aiAnalysis),
      },
    });

    return NextResponse.json({
      success: true,
      message: "Public sighting recorded and analyzed by AI successfully",
      sighting: newSighting,
      aiAnalysis,
    });
  } catch (error) {
    console.error("Error submitting sighting:", error);
    return NextResponse.json(
      { success: false, error: "Failed to record sighting submission" },
      { status: 500 }
    );
  }
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const caseId = searchParams.get("caseId");

    const where: any = {};
    if (caseId) {
      where.caseId = Number(caseId);
    }

    const sightings = await prisma.sighting.findMany({
      where,
      orderBy: { createdAt: "desc" },
      include: {
        case: {
          select: {
            applicationId: true,
            fullName: true,
            photoUrl: true,
          },
        },
      },
    });

    return NextResponse.json({
      success: true,
      sightings,
    });
  } catch (error) {
    console.error("Error fetching sightings:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch sightings" },
      { status: 500 }
    );
  }
}
