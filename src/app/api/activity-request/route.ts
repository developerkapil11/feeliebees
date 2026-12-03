
import { NextResponse } from "next/server";
import { createClient } from "@sanity/client";
import { activities } from "@/content/activities";

export const runtime = "nodejs";

const sanityClient = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
  apiVersion: "2026-12-03",
  useCdn: false,
  token: process.env.SANITY_API_TOKEN,
});

// Escape dynamic content before inserting it into HTML.
function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[char];
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const email =
      typeof body.email === "string"
        ? body.email.trim().toLowerCase()
        : "";

    const activityId =
      typeof body.activityId === "string"
        ? body.activityId
        : "";

    const joinMailingList = body.joinMailingList;

    // 1. Validate request
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        {
          success: false,
          message: "Please enter a valid email address.",
        },
        { status: 400 }
      );
    }

    if (!activityId || typeof joinMailingList !== "boolean") {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid activity or checkbox value.",
        },
        { status: 400 }
      );
    }

    // 2. Find activity
    const activity = activities.find(
      (item) => item.id === activityId
    );

    if (!activity) {
      return NextResponse.json(
        {
          success: false,
          message: "Activity not found.",
        },
        { status: 404 }
      );
    }

    // 3. Check environment variables
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
    const resendApiKey = process.env.RESEND_API_KEY;
    const fromEmail = process.env.RESEND_FROM_EMAIL;
    const sanityToken = process.env.SANITY_API_TOKEN;

    const missingVariables = [
      !siteUrl && "NEXT_PUBLIC_SITE_URL",
      !resendApiKey && "RESEND_API_KEY",
      !fromEmail && "RESEND_FROM_EMAIL",
      !sanityToken && "SANITY_API_TOKEN",
    ].filter(Boolean);

    if (missingVariables.length > 0) {
      console.error("Missing environment variables:", missingVariables);

      return NextResponse.json(
        {
          success: false,
          message: "Server configuration is incomplete.",
          missingVariables,
        },
        { status: 500 }
      );
    }

    // 4. Generate public download URL
    const downloadUrl = new URL(activity.file, siteUrl).toString();

    if (!["http:", "https:"].includes(new URL(downloadUrl).protocol)) {
      return NextResponse.json(
        { success: false, message: "Invalid activity download URL." },
        { status: 400 }
      );
    }

    // 5. Save email and checkbox value in Sanity
    let sanityDocument;

    try {
      sanityDocument = await sanityClient.create({
        _type: "activityDownload",
        email,
        joinMailingList,
      });
    } catch (sanityError) {
      console.error("Sanity save error:", sanityError);

      return NextResponse.json(
        {
          success: false,
          message: "Could not save your email. Please try again.",
        },
        { status: 500 }
      );
    }

    // 6. Prepare email
    const safeTitle = escapeHtml(activity.title);
    const safeDownloadUrl = escapeHtml(downloadUrl);

    const emailHtml = `
      <!DOCTYPE html>
      <html>
        <body style="margin:0;padding:30px;background:#f8f5f0;font-family:Arial,sans-serif;color:#333;">
          <div style="max-width:600px;margin:auto;background:#ffffff;padding:35px;border-radius:12px;">
            <h2 style="color:#654735;">Thank you for choosing Feeliebees!</h2>

            <p>Your activity <strong>${safeTitle}</strong> is ready to download.</p>

            <div style="margin:30px 0;">
              <a
                href="${safeDownloadUrl}"
                style="background:#f4a261;color:#ffffff;padding:14px 25px;text-decoration:none;border-radius:6px;display:inline-block;"
              >
                Download Activity
              </a>
            </div>

            <p>If the button does not work, copy this link:</p>
            <p>
              <a href="${safeDownloadUrl}" style="color:#b87542;">
                ${safeDownloadUrl}
              </a>
            </p>

            <p>Happy learning!</p>
            <p><strong>Team Feeliebees</strong></p>
          </div>
        </body>
      </html>
    `;

    // 7. Send email through Resend
    let resendResponse;
    let resendResult;

    try {
      resendResponse = await fetch(
        "https://api.resend.com/emails",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${resendApiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: fromEmail,
            to: [email],
            subject: `Your Feeliebees activity: ${activity.title}`,
            html: emailHtml,
          }),
        }
      );

      resendResult = await resendResponse.json();
    } catch (resendError) {
      console.error("Resend connection error:", resendError);

      return NextResponse.json(
        {
          success: false,
          message: "Could not connect to the email service.",
          savedInSanity: true,
          sanityId: sanityDocument._id,
        },
        { status: 502 }
      );
    }

    // 8. Handle Resend errors
    if (!resendResponse.ok) {
      console.error("Resend API error:", {
        status: resendResponse.status,
        details: resendResult,
      });

      return NextResponse.json(
        {
          success: false,
          message:
            resendResult?.message ||
            "Your email could not be sent. Please try again.",
          savedInSanity: true,
          sanityId: sanityDocument._id,
          resendError: resendResult,
        },
        { status: 502 }
      );
    }

    // 9. Success
    return NextResponse.json({
      success: true,
      message: "Activity download link sent successfully!",
      savedInSanity: true,
      sanityId: sanityDocument._id,
      emailId: resendResult.id,
    });
  } catch (error) {
    console.error("Activity download API error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong. Please try again.",
      },
      { status: 500 }
    );
  }
}
