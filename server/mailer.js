// server/mailer.js
import nodemailer from 'nodemailer';

/**
 * Escape HTML special characters to prevent HTML/script injection in email clients.
 */
function escapeHtml(value) {
  if (value === null || value === undefined) return '';
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getEmailConfig() {
  const host = process.env.SMTP_HOST?.trim();
  const port = parseInt(process.env.SMTP_PORT || '587', 10);
  const secure = process.env.SMTP_SECURE === 'true' || port === 465;
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS;
  const to = process.env.NOTIFY_EMAIL_TO?.trim();
  const from = process.env.NOTIFY_EMAIL_FROM?.trim() || user;

  const isConfigured = Boolean(host && user && pass && to && from);
  return { host, port, secure, user, pass, to, from, isConfigured };
}

let cachedTransporter = null;
let cachedConfigKey = '';

function getTransporter(config) {
  const key = `${config.host}:${config.port}:${config.secure}:${config.user}`;
  if (cachedTransporter && cachedConfigKey === key) {
    return cachedTransporter;
  }
  cachedTransporter = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.secure,
    auth: {
      user: config.user,
      pass: config.pass,
    },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
  });
  cachedConfigKey = key;
  return cachedTransporter;
}

// Tracks enquiry IDs that already triggered a notification in this process to prevent duplicates
const notifiedIds = new Set();

function formatIST(dateValue) {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short',
      timeZone: 'Asia/Kolkata',
    }).format(new Date(dateValue || Date.now()));
  } catch {
    return new Date().toISOString();
  }
}

export function isEmailConfigured() {
  return getEmailConfig().isConfigured;
}

/**
 * Sends a structured HTML + plain-text enquiry notification email.
 * Never throws: returns { sent, configured, messageId?, error? } so database saves are never lost.
 */
export async function sendEnquiryNotification(inquiry) {
  const inquiryId = String(inquiry?._id || inquiry?.id || '');
  if (inquiryId && notifiedIds.has(inquiryId)) {
    return { sent: false, configured: isEmailConfigured(), duplicate: true };
  }

  const config = getEmailConfig();
  if (!config.isConfigured) {
    console.warn(
      '⚠️ Email notification skipped: SMTP_HOST, SMTP_USER, SMTP_PASS, and NOTIFY_EMAIL_TO are not all configured in .env.'
    );
    return { sent: false, configured: false };
  }

  const name = escapeHtml(inquiry.name);
  const phoneRaw = String(inquiry.phone || '').replace(/\D/g, '').slice(-10);
  const phone = escapeHtml(phoneRaw || inquiry.phone);
  const cityVillage = escapeHtml(inquiry.cityVillage);
  const district = escapeHtml(inquiry.district);
  const state = escapeHtml(inquiry.state);
  const pinCode = escapeHtml(inquiry.pinCode);
  const serviceType = escapeHtml(inquiry.type);
  const isTorch = String(inquiry.type || '').toLowerCase().includes('torch');
  const bill = isTorch ? 'Not applicable' : escapeHtml(inquiry.bill || 'Not provided');
  const submittedAt = formatIST(inquiry.createdAt);
  const waLink = phoneRaw ? `https://wa.me/91${phoneRaw}` : '';

  const textBody = [
    'New Customer Enquiry – JAI INDUSTRIES',
    '----------------------------------------',
    `Enquiry ID: ${inquiryId || 'N/A'}`,
    `Submitted At: ${submittedAt} IST`,
    '',
    `Full Name: ${inquiry.name}`,
    `Phone Number: +91 ${phoneRaw || inquiry.phone}`,
    `City / Village: ${inquiry.cityVillage}`,
    `District: ${inquiry.district}`,
    `State: ${inquiry.state}`,
    `PIN Code: ${inquiry.pinCode}`,
    `Service / Product: ${inquiry.type}`,
    `Monthly Electricity Bill: ${isTorch ? 'Not applicable' : inquiry.bill || 'Not provided'}`,
    waLink ? `\nWhatsApp Customer: ${waLink}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const htmlBody = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>New Customer Enquiry – JAI INDUSTRIES</title>
</head>
<body style="margin:0;padding:0;background-color:#f1f5f9;font-family:Arial,Helvetica,sans-serif;color:#0f172a;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#f1f5f9;padding:24px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;background-color:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #e2e8f0;">
          <tr>
            <td style="background-color:#0a2540;padding:22px 28px;">
              <div style="font-size:11px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;color:#fbbf24;margin-bottom:6px;">New Customer Enquiry</div>
              <div style="font-size:22px;font-weight:800;color:#ffffff;letter-spacing:-0.2px;">JAI INDUSTRIES</div>
            </td>
          </tr>
          <tr>
            <td style="padding:26px 28px;">
              <p style="margin:0 0 18px 0;font-size:14px;line-height:1.6;color:#475569;">
                A new customer enquiry has been submitted through the website and saved to the database.
              </p>

              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;font-size:14px;">
                <tr>
                  <td style="padding:10px 12px;background:#f8fafc;border:1px solid #e2e8f0;font-weight:700;color:#334155;width:38%;">Full Name</td>
                  <td style="padding:10px 12px;border:1px solid #e2e8f0;color:#0f172a;">${name}</td>
                </tr>
                <tr>
                  <td style="padding:10px 12px;background:#f8fafc;border:1px solid #e2e8f0;font-weight:700;color:#334155;">Phone Number</td>
                  <td style="padding:10px 12px;border:1px solid #e2e8f0;color:#0f172a;">
                    <a href="tel:+91${phone}" style="color:#0b4ea2;text-decoration:none;font-weight:700;">+91 ${phone}</a>
                  </td>
                </tr>
                <tr>
                  <td style="padding:10px 12px;background:#f8fafc;border:1px solid #e2e8f0;font-weight:700;color:#334155;">City / Village</td>
                  <td style="padding:10px 12px;border:1px solid #e2e8f0;color:#0f172a;">${cityVillage}</td>
                </tr>
                <tr>
                  <td style="padding:10px 12px;background:#f8fafc;border:1px solid #e2e8f0;font-weight:700;color:#334155;">District</td>
                  <td style="padding:10px 12px;border:1px solid #e2e8f0;color:#0f172a;">${district}</td>
                </tr>
                <tr>
                  <td style="padding:10px 12px;background:#f8fafc;border:1px solid #e2e8f0;font-weight:700;color:#334155;">State / UT</td>
                  <td style="padding:10px 12px;border:1px solid #e2e8f0;color:#0f172a;">${state}</td>
                </tr>
                <tr>
                  <td style="padding:10px 12px;background:#f8fafc;border:1px solid #e2e8f0;font-weight:700;color:#334155;">PIN Code</td>
                  <td style="padding:10px 12px;border:1px solid #e2e8f0;color:#0f172a;">${pinCode}</td>
                </tr>
                <tr>
                  <td style="padding:10px 12px;background:#f8fafc;border:1px solid #e2e8f0;font-weight:700;color:#334155;">Service / Product</td>
                  <td style="padding:10px 12px;border:1px solid #e2e8f0;color:#0b4ea2;font-weight:700;">${serviceType}</td>
                </tr>
                <tr>
                  <td style="padding:10px 12px;background:#f8fafc;border:1px solid #e2e8f0;font-weight:700;color:#334155;">Monthly Electricity Bill</td>
                  <td style="padding:10px 12px;border:1px solid #e2e8f0;color:#0f172a;">${bill}</td>
                </tr>
                <tr>
                  <td style="padding:10px 12px;background:#f8fafc;border:1px solid #e2e8f0;font-weight:700;color:#334155;">Submitted At</td>
                  <td style="padding:10px 12px;border:1px solid #e2e8f0;color:#475569;">${escapeHtml(submittedAt)} IST</td>
                </tr>
                <tr>
                  <td style="padding:10px 12px;background:#f8fafc;border:1px solid #e2e8f0;font-weight:700;color:#334155;">Enquiry ID</td>
                  <td style="padding:10px 12px;border:1px solid #e2e8f0;color:#64748b;font-size:12px;">${escapeHtml(inquiryId || 'N/A')}</td>
                </tr>
              </table>

              <div style="margin-top:22px;">
                <a href="tel:+91${phone}" style="display:inline-block;padding:11px 18px;background-color:#0b4ea2;color:#ffffff;text-decoration:none;border-radius:8px;font-size:13px;font-weight:700;margin-right:8px;">Call Customer</a>
                ${
                  waLink
                    ? `<a href="${waLink}" style="display:inline-block;padding:11px 18px;background-color:#15803d;color:#ffffff;text-decoration:none;border-radius:8px;font-size:13px;font-weight:700;">WhatsApp Customer</a>`
                    : ''
                }
              </div>
            </td>
          </tr>
          <tr>
            <td style="padding:16px 28px;background-color:#f8fafc;border-top:1px solid #e2e8f0;font-size:12px;color:#64748b;">
              JAI INDUSTRIES • New Bus Stand Bali, Bali, Dist. Pali, Rajasthan, India<br />
              Automated notification from your website enquiry form.
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  try {
    const transporter = getTransporter(config);
    const info = await transporter.sendMail({
      from: config.from,
      to: config.to,
      subject: 'New Customer Enquiry – JAI INDUSTRIES',
      text: textBody,
      html: htmlBody,
    });

    if (inquiryId) {
      notifiedIds.add(inquiryId);
      // Bound in-memory cache size safely
      if (notifiedIds.size > 5000) {
        const firstKey = notifiedIds.values().next().value;
        notifiedIds.delete(firstKey);
      }
    }

    return { sent: true, configured: true, messageId: info.messageId };
  } catch (err) {
    console.error('❌ Email notification delivery failed:', err?.message || err);
    return { sent: false, configured: true, error: 'Email delivery failed' };
  }
}
