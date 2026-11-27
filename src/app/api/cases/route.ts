import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { generateReportEnhancements } from "@/lib/gemini";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get("query")?.trim() || "";
    const status = searchParams.get("status") || "";
    const state = searchParams.get("state") || "";
    const gender = searchParams.get("gender") || "";

    const where: any = {};

    if (status && status !== "ALL") {
      where.status = status;
    }

    if (state && state !== "ALL") {
      where.state = state;
    }

    if (gender && gender !== "ALL") {
      where.gender = gender;
    }

    if (query) {
      where.OR = [
        { fullName: { contains: query } },
        { applicationId: { contains: query } },
        { district: { contains: query } },
        { cityVillage: { contains: query } },
        { state: { contains: query } },
      ];
    }

    const cases = await prisma.case.findMany({
      where,
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        applicationId: true,
        status: true,
        fullName: true,
        nickname: true,
        photoUrl: true,
        age: true,
        gender: true,
        height: true,
        identifyingMarks: true,
        state: true,
        district: true,
        cityVillage: true,
        missingDate: true,
        missingTime: true,
        topWear: true,
        bottomWear: true,
        clothingColour: true,
        aiPublicAppeal: true,
        aiStandardSummary: true,
        createdAt: true,
      },
    });

    return NextResponse.json({
      success: true,
      data: cases,
      count: cases.length,
    });
  } catch (error) {
    console.error("Error retrieving cases:", error);
    return NextResponse.json(
      { success: false, error: "Failed to query missing person reports" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { sessionToken, ...formData } = body;

    // Validate authentication session token
    if (!sessionToken) {
      return NextResponse.json(
        { success: false, error: "Authentication required. Please complete mobile verification." },
        { status: 401 }
      );
    }

    const validSession = await prisma.otpVerification.findUnique({
      where: { sessionToken },
    });

    if (!validSession || !validSession.verified) {
      return NextResponse.json(
        { success: false, error: "Invalid or expired session. Please re-verify." },
        { status: 401 }
      );
    }

    // Generate unique sequential Application ID
    const totalCount = await prisma.case.count();
    const nextSeq = (totalCount + 1).toString().padStart(6, "0");
    const applicationId = `SMD-2026-${nextSeq}`;

    // Call Gemini to generate standardized summary and public appeal
    const aiEnhancement = await generateReportEnhancements(formData);

    // Save to database
    const newCase = await prisma.case.create({
      data: {
        applicationId,
        status: "ACTIVE",
        fullName: formData.fullName || "Unspecified Name",
        nickname: formData.nickname || null,
        photoUrl: formData.photoUrl || "https://images.unsplash.com/photo-1544717305-2782549b5136?w=600&auto=format&fit=crop&q=80",
        dateOfBirth: formData.dateOfBirth || null,
        age: parseInt(formData.age) || 0,
        gender: formData.gender || "Other",
        height: formData.height || "Not specified",
        weight: formData.weight || null,
        skinTone: formData.skinTone || null,
        identifyingMarks: formData.identifyingMarks || "None reported",
        bloodGroup: formData.bloodGroup || null,
        physicalDisability: formData.physicalDisability || null,
        medicalConditions: formData.medicalConditions || null,
        languagesSpoken: formData.languagesSpoken || null,
        nationality: formData.nationality || "Indian",

        hairColour: formData.hairColour || null,
        hairStyle: formData.hairStyle || null,
        eyeColour: formData.eyeColour || null,
        clothingColour: formData.clothingColour || null,
        topWear: formData.topWear || null,
        bottomWear: formData.bottomWear || null,
        footwear: formData.footwear || null,
        accessories: formData.accessories || null,
        additionalIdentifyingInfo: formData.additionalIdentifyingInfo || null,

        missingDate: formData.missingDate || new Date().toISOString().split("T")[0],
        missingTime: formData.missingTime || null,
        country: "India",
        state: formData.state || "Delhi",
        district: formData.district || "General",
        cityVillage: formData.cityVillage || "General",
        fullAddress: formData.fullAddress || "Not provided",
        landmark: formData.landmark || null,
        gpsCoordinates: formData.gpsCoordinates || null,
        lastSeenBy: formData.lastSeenBy || null,

        whereLastSeen: formData.whereLastSeen || null,
        whatDoing: formData.whatDoing || null,
        circumstances: formData.circumstances || "Details submitted by family.",
        wasTravelling: Boolean(formData.wasTravelling),
        knownDestination: formData.knownDestination || null,
        wasAccompanied: Boolean(formData.wasAccompanied),
        additionalCircumstances: formData.additionalCircumstances || null,
        previousIncidents: formData.previousIncidents || null,

        reporterName: formData.reporterName || "Guardian",
        reporterRelation: formData.reporterRelation || "Relative",
        reporterMobile: validSession.mobileNumber,
        reporterAltMobile: formData.reporterAltMobile || null,
        reporterEmail: formData.reporterEmail || null,
        reporterAddress: formData.reporterAddress || "Confidential",
        reporterState: formData.reporterState || formData.state || "Delhi",
        reporterDistrict: formData.reporterDistrict || formData.district || "General",
        preferredLanguage: formData.preferredLanguage || "English",
        emergencyContactPerson: formData.emergencyContactPerson || null,
        reporterPhotoProof: formData.reporterPhotoProof || null,
        reporterVerificationQuality: formData.reporterVerificationQuality || null,

        policeStationName: formData.policeStationName || null,
        policeStationLocation: formData.policeStationLocation || null,
        policeState: formData.policeState || null,
        policeDistrict: formData.policeDistrict || null,
        officialComplaintRegistered: Boolean(formData.officialComplaintRegistered),
        firGdNumber: formData.firGdNumber || null,
        complaintDate: formData.complaintDate || null,
        policeDocUrl: formData.policeDocUrl || null,

        additionalPhotos: formData.additionalPhotos ? JSON.stringify(formData.additionalPhotos) : null,
        supportingDocs: formData.supportingDocs ? JSON.stringify(formData.supportingDocs) : null,

        aiStandardSummary: aiEnhancement.standardizedEnglishSummary,
        aiPublicAppeal: aiEnhancement.publicAppealMessage,
        aiPhysicalSummary: aiEnhancement.physicalAppearanceSummary,
        aiLocationSummary: aiEnhancement.lastKnownLocationSummary,
        aiInconsistencies: aiEnhancement.inconsistenciesOrMissingData.join(", "),
        sharedDestinations: JSON.stringify([]),
      },
    });

    return NextResponse.json({
      success: true,
      message: "Missing person report successfully registered",
      case: newCase,
      applicationId: newCase.applicationId,
    });
  } catch (error) {
    console.error("Error creating missing person report:", error);
    return NextResponse.json(
      { success: false, error: "Failed to register report. Please check required fields." },
      { status: 500 }
    );
  }
}
