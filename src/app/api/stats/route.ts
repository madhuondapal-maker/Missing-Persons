import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const [totalCases, activeCases, solvedCases, pendingCases] = await Promise.all([
      prisma.case.count(),
      prisma.case.count({ where: { status: "ACTIVE" } }),
      prisma.case.count({ where: { status: "SOLVED" } }),
      prisma.case.count({ where: { status: "PENDING" } }),
    ]);

    return NextResponse.json({
      success: true,
      data: {
        totalCases,
        activeCases,
        solvedCases,
        pendingCases,
      },
    });
  } catch (error) {
    console.error("Error fetching stats:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch stats" },
      { status: 500 }
    );
  }
}
