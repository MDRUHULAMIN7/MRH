import nodemailer from "nodemailer";

export async function sendLeadNotification(subject: string, rows: Array<[string, string]>) {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASSWORD, COMPANY_EMAIL } = process.env;
  if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASSWORD || !COMPANY_EMAIL) {
    throw new Error("Email notification is not configured");
  }
  const transport = nodemailer.createTransport({ host: SMTP_HOST, port: Number(SMTP_PORT), secure: Number(SMTP_PORT) === 465, auth: { user: SMTP_USER, pass: SMTP_PASSWORD } });
  const html = `<h2>${escapeHtml(subject)}</h2><dl>${rows.map(([label, value]) => `<dt><strong>${escapeHtml(label)}</strong></dt><dd>${escapeHtml(value).replace(/\n/g, "<br>")}</dd>`).join("")}</dl>`;
  await transport.sendMail({ from: SMTP_USER, to: COMPANY_EMAIL, subject, text: rows.map(([label, value]) => `${label}: ${value}`).join("\n"), html });
}

function escapeHtml(value: string) { return value.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]!); }
