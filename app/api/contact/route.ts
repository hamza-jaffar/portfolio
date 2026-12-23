const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_BODY_LENGTH = 16_000;
const MAX_SUBJECT_LENGTH = 150;
const MAX_MESSAGE_LENGTH = 10_000;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isValidEmail(value: string) {
  return value.length <= 254 && EMAIL_PATTERN.test(value);
}

function jsonError(message: string, status: number) {
  return Response.json({ error: message }, { status });
}

export async function POST(request: Request) {
  const rawBody = await request.text();

  if (rawBody.length > MAX_BODY_LENGTH) {
    return jsonError("The submitted message is too large.", 413);
  }

  let submitted: unknown;

  try {
    submitted = JSON.parse(rawBody);
  } catch {
    return jsonError("Please submit a valid contact form.", 400);
  }

  if (!isRecord(submitted)) {
    return jsonError("Please submit a valid contact form.", 400);
  }

  const email =
    typeof submitted.email === "string" ? submitted.email.trim() : "";
  const subject =
    typeof submitted.subject === "string" ? submitted.subject.trim() : "";
  const message =
    typeof submitted.message === "string" ? submitted.message.trim() : "";

  if (!isValidEmail(email)) {
    return jsonError("Please enter a valid email address.", 400);
  }

  if (
    !subject ||
    subject.length > MAX_SUBJECT_LENGTH ||
    /[\r\n]/.test(subject)
  ) {
    return jsonError("Please enter a subject of 150 characters or fewer.", 400);
  }

  if (!message || message.length > MAX_MESSAGE_LENGTH) {
    return jsonError("Please enter a message of 10,000 characters or fewer.", 400);
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const recipient = process.env.EMAIL?.trim();

  if (!apiKey || !recipient || !isValidEmail(recipient)) {
    console.error(
      "Contact form delivery requires RESEND_API_KEY and a valid EMAIL address.",
    );
    return jsonError(
      "The contact form is temporarily unavailable. Please try again later.",
      503,
    );
  }

  const from =
    process.env.RESEND_FROM_EMAIL?.trim() ||
    "Portfolio Contact <onboarding@resend.dev>";

  let resendResponse: Response;

  try {
    resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [recipient],
        reply_to: email,
        subject: `Portfolio contact: ${subject}`,
        text: `From: ${email}\n\n${message}`,
      }),
    });
  } catch (error) {
    console.error(
      "Could not reach the Resend email API.",
      error instanceof Error ? error.message : "Unknown network error.",
    );
    return jsonError(
      "Unable to send your message right now. Please try again later.",
      502,
    );
  }

  if (!resendResponse.ok) {
    console.error(
      `Resend rejected the contact email with status ${resendResponse.status}.`,
    );
    return jsonError(
      "Unable to send your message right now. Please try again later.",
      502,
    );
  }

  return Response.json({ message: "Message sent successfully." });
}
