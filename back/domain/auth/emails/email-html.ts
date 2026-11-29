import type { EmailWording } from './wording.type';

const fallbackBlock = (fallback: string | undefined, url: string): string =>
  fallback === undefined
    ? ''
    : `
      <p style="margin:0 0 8px;font-size:13px;color:#78716c;">${fallback}</p>
      <p style="margin:0 0 24px;font-size:13px;word-break:break-all;color:#4d7c0f;">${url}</p>`;

// Everything that reaches the HTML is either ours or a URL we built, so there
// is nothing to escape here. Keep it that way: the day a name goes in, it has
// to be escaped, because an email client renders the same HTML a browser does.
export const renderEmailHtml = (text: EmailWording, url: string): string => `
<!doctype html>
<html><body style="margin:0;padding:24px;background:#f5f5f4;font-family:system-ui,-apple-system,'Segoe UI',sans-serif;color:#1c1917;">
  <table role="presentation" style="max-width:520px;margin:0 auto;background:#ffffff;border-radius:16px;padding:32px;">
    <tr><td>
      <h1 style="margin:0 0 16px;font-size:22px;">${text.heading}</h1>
      <p style="margin:0 0 24px;line-height:1.6;color:#44403c;">${text.lead}</p>
      <p style="margin:0 0 24px;">
        <a href="${url}" style="display:inline-block;background:#4d7c0f;color:#ffffff;text-decoration:none;padding:12px 24px;border-radius:9999px;font-weight:600;">${text.button}</a>
      </p>${fallbackBlock(text.fallback, url)}
      <p style="margin:0;font-size:13px;color:#78716c;">${text.ignore}</p>
    </td></tr>
  </table>
</body></html>`;
