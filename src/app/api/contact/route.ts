import { NextResponse } from "next/server";
import { contactSchema, getFieldErrors } from "@/lib/validation";
import { escapeHtml } from "@/lib/utils";

export const runtime = "nodejs";

const RESEND_ENDPOINT = "https://api.resend.com/emails";

interface ResendErrorBody {
  message?: string;
}

function configurationError() {
  return NextResponse.json(
    {
      ok: false,
      error:
        "Contact transmission is not configured on this deployment. Add RESEND_API_KEY, CONTACT_TO_EMAIL, and CONTACT_FROM_EMAIL to enable it.",
    },
    { status: 503 },
  );
}

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim();
  const fromEmail = process.env.CONTACT_FROM_EMAIL?.trim();

  if (!apiKey || !toEmail || !fromEmail) {
    return configurationError();
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request body." },
      { status: 400 },
    );
  }

  const parsed = contactSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: "Some fields need attention.",
        fields: getFieldErrors(parsed.error),
      },
      { status: 400 },
    );
  }

  if (parsed.data.website) {
    return NextResponse.json(
      { ok: false, error: "Message rejected by the spam check." },
      { status: 400 },
    );
  }

  const { name, email, message } = parsed.data;
  const safeName = name.replace(/[\r\n]+/g, " ").trim();
  const safeMessage = escapeHtml(message).replace(/\r?\n/g, "<br />");
  const safeEmail = escapeHtml(email);

  const textBody = [
    `New signal from ${safeName}`,
    `Reply-to: ${email}`,
    "",
    message,
    "",
    "Sent via the contact form on Ranim's developer realm.",
  ].join("\n");

  const htmlBody = `
    <div style="background:#05050f;padding:28px;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;color:#f4f1ff;">
      <div style="max-width:560px;margin:0 auto;border:2px solid #2e2b50;background:#101124;padding:22px;">
        <p style="margin:0 0 18px;color:#5ee7ff;font-size:12px;letter-spacing:1px;text-transform:uppercase;">New transmission · ranim.dev</p>
        <p style="margin:0 0 6px;color:#827b9e;font-size:11px;text-transform:uppercase;">Player name</p>
        <p style="margin:0 0 16px;font-size:16px;">${escapeHtml(safeName)}</p>
        <p style="margin:0 0 6px;color:#827b9e;font-size:11px;text-transform:uppercase;">Return signal</p>
        <p style="margin:0 0 16px;font-size:16px;">${safeEmail}</p>
        <p style="margin:0 0 6px;color:#827b9e;font-size:11px;text-transform:uppercase;">Message</p>
        <p style="margin:0;font-size:15px;line-height:1.7;white-space:normal;">${safeMessage}</p>
      </div>
    </div>
  `;

  try {
    const response = await fetch(RESEND_ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `New signal from ${safeName} — ranim.dev`,
        text: textBody,
        html: htmlBody,
      }),
    });

    if (!response.ok) {
      const errorBody = (await response
        .json()
        .catch(() => null)) as ResendErrorBody | null;
      console.error(
        "Resend rejected a contact transmission:",
        response.status,
        errorBody?.message ?? "no message",
      );

      return NextResponse.json(
        {
          ok: false,
          error:
            "The mail relay rejected the transmission. Please try again later.",
        },
        { status: 502 },
      );
    }

    return NextResponse.json({
      ok: true,
      message:
        "Signal received. The mail relay accepted your message — thank you.",
    });
  } catch (error) {
    console.error("Contact transmission failed:", error);
    return NextResponse.json(
      {
        ok: false,
        error:
          "The server could not reach the mail relay. Please try again later.",
      },
      { status: 502 },
    );
  }
}
