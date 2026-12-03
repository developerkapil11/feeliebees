
import { NextResponse } from "next/server";
import { Resend } from "resend";

export const runtime = "nodejs";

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

    const name = String(body.name ?? "").trim();
    const email = String(body.email ?? "").trim();
    const message = String(body.message ?? "").trim();

    // Validate form data
    if (
      name.length < 2 ||
      name.length > 100 ||
      email.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      message.length < 10 ||
      message.length > 4000
    ) {
      return NextResponse.json(
        { error: "Please enter valid contact details." },
        { status: 400 }
      );
    }

    //const logoPath = "/assets/logo/logo.png";
    //const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
    const apiKey = process.env.RESEND_API_KEY;
    const contactEmail = process.env.CONTACT_EMAIL;
    const fromEmail = process.env.RESEND_FROM_EMAIL;
    //const logoUrl = new URL(logoPath, siteUrl).toString();
    const logoUrl = "https://feeliebees.vercel.app/assets/logo/logo.png"

    if (!apiKey || !contactEmail || !fromEmail) {
      console.error("Resend environment variables are missing.");

      return NextResponse.json(
        { error: "Email service is not configured." },
        { status: 500 }
      );
    }

    const resend = new Resend(apiKey);

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeMessage = escapeHtml(message).replace(/\n/g, "<br />");

    const logo = logoUrl
      ? `
        <img
          src="${escapeHtml(logoUrl)}"
          alt="Feeliebees"
          width="150"
          style="display:block;max-width:150px;height:auto;margin:auto;"
        />
      `
      : `
        <div style="font-size:28px;font-weight:800;color:#253c32;">
          Feeliebees
        </div>
      `;

    const { data, error } = await resend.emails.send({
      from: `Feeliebees <${fromEmail}>`,
      to: [contactEmail],
      replyTo: email,
      subject: `New enquiry from ${name} | Feeliebees`,

      html: `
        <!DOCTYPE html>
        <html>
          <body style="margin:0;padding:30px 12px;background:#f7f7f2;font-family:Arial,sans-serif;color:#293b32;">

            <div style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:16px;overflow:hidden;">

              <div style="padding:30px 20px;text-align:center;background:#eaf1e4;">
                ${logo}

                <h1 style="font-size:23px;margin:20px 0 5px;color:#293b32;">
                  New Contact Enquiry
                </h1>

                <p style="margin:0;color:#64736a;font-size:14px;">
                  A customer has contacted Feeliebees.
                </p>
              </div>

              <div style="padding:30px 24px;">

                <p style="font-size:16px;margin-top:0;">
                  Hello Feeliebees Team,
                </p>

                <p style="font-size:14px;line-height:1.7;color:#59665e;">
                  You have received a new message through your website contact form.
                </p>

                <div style="background:#f7f8f4;border-radius:12px;padding:20px;margin:24px 0;">

                  <p style="margin:0 0 15px;font-size:14px;">
                    <strong>Customer Name</strong><br/>
                    ${safeName}
                  </p>

                  <p style="margin:0 0 15px;font-size:14px;">
                    <strong>Customer Email</strong><br/>
                    <a href="mailto:${safeEmail}" style="color:#438451;">
                      ${safeEmail}
                    </a>
                  </p>

                  <div style="font-size:14px;line-height:1.7;">
                    <strong>Message</strong>
                    <div style="margin-top:8px;padding:14px;background:#ffffff;border-radius:8px;">
                      ${safeMessage}
                    </div>
                  </div>

                </div>

                <div style="text-align:center;margin:30px 0;">
                  <a
                    href="mailto:${safeEmail}"
                    style="display:inline-block;background:#f28b45;color:#ffffff;text-decoration:none;padding:13px 28px;border-radius:9px;font-weight:bold;font-size:14px;"
                  >
                    Reply to Customer
                  </a>
                </div>

                <p style="font-size:12px;color:#89938b;line-height:1.6;">
                  This enquiry was submitted through the Feeliebees website.
                </p>

              </div>

              <div style="padding:18px;text-align:center;background:#eaf1e4;font-size:12px;color:#64736a;">
                Made with care by Feeliebees
              </div>

            </div>

          </body>
        </html>
      `,

      text: `
New Contact Enquiry - Feeliebees

Name: ${name}
Email: ${email}

Message:
${message}

Reply to: ${email}
      `,
    });

    if (error) {
      console.error("Resend error:", error);

      return NextResponse.json(
        { error: "Unable to send your message. Please try again." },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      demo: false,
      email: contactEmail,
      id: data?.id,
    });

  } catch (error) {
    console.error("Contact API error:", error);

    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
