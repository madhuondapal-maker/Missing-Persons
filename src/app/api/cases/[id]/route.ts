import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const idParam = params.id;

    const foundCase = await prisma.case.findFirst({
      where: {
        OR: [
          { applicationId: idParam },
          ...(isNaN(Number(idParam)) ? [] : [{ id: Number(idParam) }]),
        ],
      },
      include: {
        sightings: {
          orderBy: { createdAt: "desc" },
        },
      },
    });

    if (!foundCase) {
      return NextResponse.json(
        { success: false, error: "Case not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      case: foundCase,
    });
  } catch (error) {
    console.error("Error retrieving case:", error);
    return NextResponse.json(
      { success: false, error: "Failed to retrieve case details" },
      { status: 500 }
    );
  }
}

export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const idParam = params.id;
    const body = await request.json();

    const existing = await prisma.case.findFirst({
      where: {
        OR: [
          { applicationId: idParam },
          ...(isNaN(Number(idParam)) ? [] : [{ id: Number(idParam) }]),
        ],
      },
    });

    if (!existing) {
      return NextResponse.json(
        { success: false, error: "Case not found" },
        { status: 404 }
      );
    }

    const updated = await prisma.case.update({
      where: { id: existing.id },
      data: {
        ...(body.status && { status: body.status }),
        ...(body.sharedDestinations && { sharedDestinations: JSON.stringify(body.sharedDestinations) }),
      },
    });

    return NextResponse.json({
      success: true,
      message: "Case updated successfully",
      case: updated,
    });
  } catch (error) {
    console.error("Error updating case:", error);
    return NextResponse.json(
      { success: false, error: "Failed to update case" },
      { status: 500 }
    );
  }
}
