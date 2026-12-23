import { Resend } from "resend";
import { inquiryLabels } from "@/lib/contact";
import { renderEmail } from "@/lib/email";

// Each enquiry type lands in its own role inbox (all GoDaddy aliases of noraiz@ciylo.com),
// so the team can filter by address. CONTACT_TO overrides all of them, for testing.
const INBOX: Record<string, string> = {
  "new-project": "sales@ciylo.com",
  advisory: "sales@ciylo.com",
  partnership: "partner@ciylo.com",
  careers: "careers@ciylo.com",
  other: "info@ciylo.com",
};
const FROM_NO_REPLY = "Ciylo <no-reply@ciylo.com>";
const FROM_WEBSITE = "Ciylo website <no-reply@ciylo.com>";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function str(v: unknown, max: number) {
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

/** "Ada Lovelace" -> "Ada". Falls back to "there" if the name looks like a link or spam. */
function firstName(name: string) {
  const first = name.split(/\s+/)[0] ?? "";
  return first && first.length <= 30 && !/[./:@<>]/.test(first) ? first : "there";
}

export async function POST(request: Request) {
  const key = process.env.RESEND_API_KEY;
  if (!key) return Response.json({ error: "Email is not configured." }, { status: 503 });

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Bad request." }, { status: 400 });
  }

  // Honeypot: a hidden field people never see. Bots fill it; pretend it worked.
  if (str(body.website, 200)) return Response.json({ ok: true });

  const inquiry = str(body.inquiry, 40);
  const inquiryLabel = inquiryLabels[inquiry];
  const name = str(body.name, 100);
  const email = str(body.email, 200);
  const message = str(body.message, 5000);
  if (!inquiryLabel || !name || !EMAIL_RE.test(email) || !message) {
    return Response.json({ error: "Please fill in your name, a valid email and a message." }, { status: 400 });
  }

  const company = str(body.company, 120);
  const service = str(body.service, 120);
  const industry = str(body.industry, 120);
  const phone = str(body.phone, 60);
  const stage = str(body.stage, 80);
  const nda = body.nda === true;
  const careers = inquiry === "careers";
  const inbox = process.env.CONTACT_TO || INBOX[inquiry] || "info@ciylo.com";

  const subject = `[${inquiryLabel}] ${service ? `${service} · ` : ""}${name}`;
  const rows = [
    { label: "Email", value: email },
    phone && { label: "Phone", value: phone },
    company && { label: "Company", value: company },
    service && { label: "Service", value: service },
    industry && { label: "Industry", value: industry },
    stage && { label: "Stage", value: stage },
    nda && { label: "NDA", value: "Send our mutual NDA before they share details" },
  ].filter(Boolean);

  const resend = new Resend(key);

  // 1. The team copy. If this fails, tell the visitor so the lead isn't lost silently.
  const team = await resend.emails.send({
    from: FROM_WEBSITE,
    to: [inbox],
    replyTo: email,
    subject,
    html: await renderEmail("team-notification", { subject, inquiryLabel, name, email, company, rows, message }),
    text: `${subject}\n\n${rows.map((r) => r && `${r.label}: ${r.value}`).join("\n")}\n\n${message}`,
  });
  if (team.error) {
    console.error("contact: team email failed", team.error);
    return Response.json({ error: "We couldn't send your message." }, { status: 502 });
  }

  // 2. The instant confirmation to the visitor. It never repeats their message, so the
  // form can't be used to send arbitrary text to someone else's inbox from our domain.
  const reply = await resend.emails.send({
    from: FROM_NO_REPLY,
    to: [email],
    replyTo: inbox,
    subject: careers ? "Thanks for applying to Ciylo" : "Thanks for contacting Ciylo",
    html: await renderEmail(careers ? "reply-careers" : "reply-project", {
      firstName: firstName(name),
      inquiryLabel,
      nda,
    }),
  });
  if (reply.error) console.error("contact: auto-reply failed", reply.error);

  return Response.json({ ok: true });
}
