import { Resend } from "resend";

// Set RESEND_API_KEY in the server environment (Railway variables).
let client: Resend | null = null;

function getClient(): Resend {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    throw new Error("Email isn't set up: RESEND_API_KEY is missing on the server.");
  }
  client ??= new Resend(apiKey);
  return client;
}

export async function sendEmail({ to, subject, text, html }: { to: string; subject: string; text: string; html?: string }) {
  try {
    const { data, error } = await getClient().emails.send({
      from: "Mr. Todd's Workshop <hello@mrtoddsworkshop.com>",
      to: [to],
      subject: subject,
      text: text,
      html: html,
    });

    if (error) {
      console.error("Resend error:", error);
      throw new Error("Failed to send email");
    }

    return { success: true, data };
  } catch (err) {
    console.error("Failed to send email:", err);
    throw err;
  }
}
