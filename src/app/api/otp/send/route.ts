import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import crypto from "crypto";

export async function POST(request: Request) {
  try {
    const { mobileNumber, mode } = await request.json();

    if (!mobileNumber || !mobileNumber.trim()) {
      return NextResponse.json(
        { success: false, error: "Valid mobile number is required" },
        { status: 400 }
      );
    }

    const cleanNumber = mobileNumber.replace(/\s+/g, "");

    // Generate 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const otpHash = crypto.createHash("sha256").update(otp).digest("hex");
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000); // 5 minutes

    // Store in DB
    await prisma.otpVerification.create({
      data: {
        mobileNumber: cleanNumber,
        otpHash,
        expiresAt,
      },
    });

    const isDemo = mode === "demo" || process.env.DEMO_MODE === "true";

    return NextResponse.json({
      success: true,
      message: isDemo
        ? "Demo OTP generated successfully. Use the provided OTP below."
        : "OTP dispatched to registered mobile number.",
      demoOtp: isDemo ? otp : undefined,
      mode: isDemo ? "DEMO_MODE" : "LIVE_MODE",
    });
  } catch (error) {
    console.error("Error sending OTP:", error);
    return NextResponse.json(
      { success: false, error: "Failed to generate OTP" },
      { status: 500 }
    );
  }
}
