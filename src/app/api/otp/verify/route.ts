import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import crypto from "crypto";

export async function POST(request: Request) {
  try {
    const { mobileNumber, otp } = await request.json();

    if (!mobileNumber || !otp) {
      return NextResponse.json(
        { success: false, error: "Mobile number and OTP are required" },
        { status: 400 }
      );
    }

    const cleanNumber = mobileNumber.replace(/\s+/g, "");
    const submittedHash = crypto.createHash("sha256").update(otp.trim()).digest("hex");

    const record = await prisma.otpVerification.findFirst({
      where: {
        mobileNumber: cleanNumber,
        verified: false,
        expiresAt: {
          gt: new Date(),
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    if (!record) {
      return NextResponse.json(
        { success: false, error: "OTP expired or not requested. Please request a new OTP." },
        { status: 400 }
      );
    }

    if (record.attempts >= 5) {
      return NextResponse.json(
        { success: false, error: "Maximum verification attempts exceeded. Please request a new OTP." },
        { status: 429 }
      );
    }

    if (record.otpHash !== submittedHash) {
      await prisma.otpVerification.update({
        where: { id: record.id },
        data: { attempts: record.attempts + 1 },
      });
      return NextResponse.json(
        { success: false, error: "Invalid OTP code. Please try again." },
        { status: 400 }
      );
    }

    // Generate authenticated session token
    const sessionToken = "SMD-AUTH-" + crypto.randomBytes(24).toString("hex");

    await prisma.otpVerification.update({
      where: { id: record.id },
      data: {
        verified: true,
        sessionToken,
      },
    });

    return NextResponse.json({
      success: true,
      message: "Mobile number verified successfully",
      sessionToken,
      verifiedMobile: cleanNumber,
    });
  } catch (error) {
    console.error("Error verifying OTP:", error);
    return NextResponse.json(
      { success: false, error: "OTP verification failed" },
      { status: 500 }
    );
  }
}
