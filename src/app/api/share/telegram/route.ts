import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { applicationId, missingPersonName, publicReportUrl } = await request.json();

    const botToken = process.env.TELEGRAM_BOT_TOKEN;
    const channelId = process.env.TELEGRAM_CHANNEL_ID;

    const message = `🚨 *MISSING PERSON ALERT – SMART MISSING DIARY*\n\n*Name:* ${missingPersonName}\n*Application ID:* ${applicationId}\n\n📍 View complete details and report sightings:\n${publicReportUrl}\n\n_Please share widely. Every second matters._\n\n🤝 Smart Missing Diary | AI-Powered National Missing Person Platform | India`;

    if (!botToken || !channelId) {
      // Demo mode — simulate delivery record
      return NextResponse.json({
        success: true,
        delivered: false,
        mode: "DEMO_MODE",
        message: "Telegram is in Demo Mode. Configure TELEGRAM_BOT_TOKEN and TELEGRAM_CHANNEL_ID in .env for live delivery.",
        simulatedMessage: message,
      });
    }

    const telegramResponse = await fetch(
      `https://api.telegram.org/bot${botToken}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: channelId,
          text: message,
          parse_mode: "Markdown",
        }),
      }
    );

    if (!telegramResponse.ok) {
      const error = await telegramResponse.json();
      return NextResponse.json({
        success: false,
        delivered: false,
        mode: "LIVE_MODE",
        error: `Telegram API error: ${error.description}`,
      });
    }

    return NextResponse.json({
      success: true,
      delivered: true,
      mode: "LIVE_MODE",
      message: "Alert successfully published to Telegram channel.",
    });
  } catch (error) {
    console.error("Telegram dispatch error:", error);
    return NextResponse.json(
      { success: false, delivered: false, error: "Failed to dispatch Telegram alert" },
      { status: 500 }
    );
  }
}
