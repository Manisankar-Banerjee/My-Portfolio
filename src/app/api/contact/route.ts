import { Resend } from "resend";

type ContactFields = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });
}

function readContactFields(
  value: unknown,
):
  | { fields: ContactFields }
  | { error: string }
  | { spam: true } {
  if (!isRecord(value)) {
    return { error: "Provide a valid contact form submission." };
  }

  const { name, email, subject, message } = value;
  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof subject !== "string" ||
    typeof message !== "string"
  ) {
    return { error: "Name, email, subject, and message are required." };
  }

  if (typeof value.website === "string" && value.website.trim()) {
    return { spam: true };
  }

  const fields = {
    name: name.trim(),
    email: email.trim(),
    subject: subject.trim(),
    message: message.trim(),
  };

  if (
    fields.name.length < 2 ||
    fields.name.length > 100 ||
    fields.subject.length < 2 ||
    fields.subject.length > 160 ||
    fields.message.length < 10 ||
    fields.message.length > 4000 ||
    fields.email.length > 254 ||
    /[\u0000-\u001f\u007f]/.test(fields.name) ||
    /[\u0000-\u001f\u007f]/.test(fields.subject) ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)
  ) {
    return {
      error:
        "Check your details: name (2–100 characters), valid email, subject (2–160), and message (10–4000) are required.",
    };
  }

  return { fields };
}

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > 16_384) {
    return Response.json(
      {
        ok: false,
        code: "request_too_large",
        message: "Contact request is too large.",
      },
      { status: 413 },
    );
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return Response.json(
      {
        ok: false,
        code: "invalid_json",
        message: "Request body must be valid JSON.",
      },
      { status: 400 },
    );
  }

  const parsed = readContactFields(payload);
  if ("error" in parsed) {
    return Response.json(
      { ok: false, code: "invalid_input", message: parsed.error },
      { status: 400 },
    );
  }
  if ("spam" in parsed) {
    return Response.json(
      {
        ok: false,
        code: "invalid_input",
        message: "Unable to process this submission.",
      },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  const to = process.env.CONTACT_TO_EMAIL;

  if (!apiKey || !from || !to) {
    return Response.json(
      {
        ok: false,
        code: "email_not_configured",
        message:
          "Email delivery is not configured yet. Use the direct email draft below, or configure the Resend environment variables before enabling server delivery.",
      },
      { status: 503 },
    );
  }

  const { name, email, subject, message } = parsed.fields;
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeSubject = escapeHtml(subject);
  const safeMessage = escapeHtml(message);

  try {
    const resend = new Resend(apiKey);
    const { data, error } = await resend.emails.send({
      from,
      to: [to],
      replyTo: email,
      subject: `Portfolio contact: ${subject}`,
      text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`,
      html: `
        <h2>Portfolio contact</h2>
        <p><strong>Name:</strong> ${safeName}</p>
        <p><strong>Email:</strong> ${safeEmail}</p>
        <p><strong>Subject:</strong> ${safeSubject}</p>
        <p><strong>Message:</strong></p>
        <p style="white-space: pre-wrap">${safeMessage}</p>
      `,
    });

    if (error || !data) {
      console.error("Contact email provider rejected the request", error);
      return Response.json(
        {
          ok: false,
          code: "email_delivery_failed",
          message:
            "The email provider did not accept your message. Please use the direct email draft below.",
        },
        { status: 502 },
      );
    }

    return Response.json({
      ok: true,
      message: "The email provider accepted your message.",
    });
  } catch (error) {
    console.error("Contact email provider request failed", error);
    return Response.json(
      {
        ok: false,
        code: "email_service_unavailable",
        message:
          "The email provider could not be reached. Please use the direct email draft below.",
      },
      { status: 502 },
    );
  }
}
