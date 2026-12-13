const WAKTU = new Intl.DateTimeFormat("id-ID", {
  dateStyle: "long",
  timeStyle: "short",
  timeZone: "Asia/Jakarta",
});

type ContactNotification = {
  name: string;
  email: string;
  subject: string | null;
  message: string;
  receivedAt: Date;
  adminUrl?: string | null;
};

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function contactSubject(data: ContactNotification) {
  return data.subject
    ? `[Portofolio] ${data.subject}`
    : `[Portofolio] Pesan dari ${data.name}`;
}

export function contactText(data: ContactNotification) {
  const waktu = `${WAKTU.format(data.receivedAt)} WIB`;

  return [
    "Pesan baru dari formulir kontak portofolio",
    "",
    `Nama   : ${data.name}`,
    `Email  : ${data.email}`,
    `Subjek : ${data.subject || "-"}`,
    `Waktu  : ${waktu}`,
    "",
    "------------------------------------------------------------",
    "",
    data.message,
    "",
    "------------------------------------------------------------",
    "",
    `Balas email ini untuk membalas langsung ke ${data.name} (${data.email}).`,
  ].join("\n");
}

export function contactHtml(data: ContactNotification) {
  const waktu = `${WAKTU.format(data.receivedAt)} WIB`;
  const nama = escapeHtml(data.name);
  const email = escapeHtml(data.email);
  const subjek = escapeHtml(data.subject || "Pesan tanpa subjek");
  const pesan = escapeHtml(data.message);
  const adminUrl = data.adminUrl ? escapeHtml(data.adminUrl) : null;

  const metaRow = (label: string, value: string, href?: string) => `
    <tr>
      <td style="padding:6px 0;font-family:Consolas,Menlo,monospace;font-size:10px;letter-spacing:1.6px;text-transform:uppercase;color:#8a8a8a;width:84px;vertical-align:top;">${label}</td>
      <td style="padding:6px 0;font-size:14px;line-height:1.5;color:#101010;vertical-align:top;">${
        href
          ? `<a href="${href}" style="color:#101010;text-decoration:underline;">${value}</a>`
          : value
      }</td>
    </tr>`;

  return `<!doctype html>
<html lang="id">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <title>${subjek}</title>
  </head>
  <body style="margin:0;padding:0;background:#f2f2f2;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f2f2f2;padding:24px 12px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border:1px solid #e4e4e4;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;">
            <tr>
              <td style="background:#101010;padding:20px 24px;">
                <span style="display:inline-block;width:8px;height:8px;background:#E50914;margin-right:10px;vertical-align:middle;"></span>
                <span style="color:#ffffff;font-family:Consolas,Menlo,monospace;font-size:11px;letter-spacing:2.4px;text-transform:uppercase;vertical-align:middle;">Pesan baru &middot; Portofolio</span>
              </td>
            </tr>
            <tr>
              <td style="padding:24px 24px 4px;">
                <h1 style="margin:0 0 6px;font-size:20px;line-height:1.35;font-weight:600;color:#101010;">${subjek}</h1>
                <p style="margin:0;font-size:12px;color:#8a8a8a;">${escapeHtml(waktu)}</p>
              </td>
            </tr>
            <tr>
              <td style="padding:12px 24px 0;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                  ${metaRow("Nama", nama)}
                  ${metaRow("Email", email, `mailto:${email}`)}
                  ${metaRow("Subjek", escapeHtml(data.subject || "-"))}
                </table>
              </td>
            </tr>
            <tr>
              <td style="padding:18px 24px 0;">
                <div style="border-left:3px solid #E50914;padding:2px 0 2px 14px;font-size:15px;line-height:1.7;color:#1f1f1f;white-space:pre-wrap;">${pesan}</div>
              </td>
            </tr>
            ${
              adminUrl
                ? `<tr>
              <td style="padding:24px 24px 0;">
                <a href="${adminUrl}" style="display:inline-block;background:#E50914;color:#ffffff;font-family:Consolas,Menlo,monospace;font-size:11px;letter-spacing:1.8px;text-transform:uppercase;text-decoration:none;padding:12px 18px;">Buka inbox admin</a>
              </td>
            </tr>`
                : ""
            }
            <tr>
              <td style="padding:24px;border-top:1px solid #ececec;font-size:12px;line-height:1.7;color:#6b6b6b;">
                Balas email ini untuk membalas langsung ke
                <a href="mailto:${email}" style="color:#101010;text-decoration:underline;">${nama}</a>.
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}
