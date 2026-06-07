import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3001;
const ZEPTOMAIL_TOKEN = process.env.ZEPTOMAIL_TOKEN;
const ZEPTOMAIL_API = 'https://api.zeptomail.in/v1.1/email';
const FROM_ADDRESS = 'info@spectratechnologies.solutions';
const FROM_NAME = 'Spectra Technologies';
const ADMIN_EMAILS = ['info@spectratechnologies.solutions', 'Spectratechnologies7@gmail.com'];

// Allowed origins for CORS. Set ALLOWED_ORIGINS as a comma-separated list in production.
const allowedOrigins = (process.env.ALLOWED_ORIGINS || '')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: allowedOrigins.length > 0 ? allowedOrigins : true,
  })
);

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildEmailHtml(lead) {
  return `
    <!DOCTYPE html>
    <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background-color: #1a56db; color: white; padding: 20px; border-radius: 5px 5px 0 0; }
          .content { background-color: #f9fafb; padding: 20px; border: 1px solid #e5e7eb; }
          .field { margin-bottom: 15px; }
          .label { font-weight: bold; color: #1a56db; }
          .value { margin-top: 5px; }
          .footer { margin-top: 20px; padding: 15px; background-color: #f3f4f6; border-radius: 0 0 5px 5px; text-align: center; font-size: 12px; color: #6b7280; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h2 style="margin: 0;">New Lead from Spectra Technologies Website</h2>
          </div>
          <div class="content">
            <div class="field">
              <div class="label">Name:</div>
              <div class="value">${escapeHtml(lead.name)}</div>
            </div>
            <div class="field">
              <div class="label">Email:</div>
              <div class="value"><a href="mailto:${escapeHtml(lead.email)}">${escapeHtml(lead.email)}</a></div>
            </div>
            <div class="field">
              <div class="label">Phone:</div>
              <div class="value"><a href="tel:${escapeHtml(lead.phone)}">${escapeHtml(lead.phone)}</a></div>
            </div>
            <div class="field">
              <div class="label">Service Interested In:</div>
              <div class="value">${escapeHtml(lead.service)}</div>
            </div>
            <div class="field">
              <div class="label">Message:</div>
              <div class="value">${escapeHtml(lead.message)}</div>
            </div>
          </div>
          <div class="footer">
            <p>Copyright &copy; 2026, Spectra Technologies</p>
            <p>This email was sent from your Spectra Technologies website contact form.</p>
          </div>
        </div>
      </body>
    </html>
  `;
}

app.post('/api/send-lead', async (req, res) => {
  if (!ZEPTOMAIL_TOKEN) {
    console.error('ZEPTOMAIL_TOKEN is not set');
    return res.status(500).json({ success: false, error: 'Mail service not configured' });
  }

  const { name, email, phone, service, message } = req.body || {};

  if (!name || !email || !phone || !service || !message) {
    return res.status(400).json({ success: false, error: 'All fields are required' });
  }

  try {
    const zeptoResponse = await fetch(ZEPTOMAIL_API, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Authorization: ZEPTOMAIL_TOKEN,
      },
      body: JSON.stringify({
        from: { address: FROM_ADDRESS, name: FROM_NAME },
        to: ADMIN_EMAILS.map((address) => ({ email_address: { address } })),
        reply_to: [{ address: email, name }],
        subject: `New Lead: ${name} - ${service}`,
        htmlbody: buildEmailHtml({ name, email, phone, service, message }),
      }),
    });

    if (!zeptoResponse.ok) {
      const errorText = await zeptoResponse.text();
      console.error('ZeptoMail API error:', errorText);
      return res.status(502).json({ success: false, error: 'Failed to send email' });
    }

    const data = await zeptoResponse.json();
    return res.json({ success: true, data });
  } catch (error) {
    console.error('Error sending email:', error);
    return res.status(500).json({ success: false, error: 'Unexpected error' });
  }
});

app.get('/health', (_req, res) => res.json({ status: 'ok' }));

// Serve the built frontend (dist/) and fall back to index.html for SPA routes.
const distPath = path.join(__dirname, '..', 'dist');
app.use(express.static(distPath));
app.get('*', (_req, res) => {
  res.sendFile(path.join(distPath, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Spectra server running on port ${PORT}`);
});
